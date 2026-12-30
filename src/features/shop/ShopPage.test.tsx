import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { createQueryClient } from '@/api/queryClient'
import type { CatalogProduct, UpcomingTurn } from '@/api/types'
import { fakeApi, ok } from '@/test/fakeApi'
import ShopPage from './ShopPage'

const enMinutos = (minutos: number) => new Date(Date.now() + minutos * 60_000).toISOString()

const turno = (scheduleId: string, slotName: string, abreEn: number): UpcomingTurn => ({
  scheduleId, slotName, serviceDate: '2026-12-30', startTime: '12:00:00', endTime: '13:30:00', startsAt: enMinutos(abreEn + 60),
  ordersOpenAt: enMinutos(abreEn), cartId: 'c', cartName: 'Carrito', cashPickupUntil: enMinutos(200), paidPickupUntil: enMinutos(900),
})

const producto = (scheduleId: string, productName: string, otros: Partial<CatalogProduct> = {}): CatalogProduct => ({
  cartId: 'c', cartName: 'Carrito', scheduleId, slotName: 'x', startTime: '12:00:00', endTime: '13:30:00', productId: productName, productName,
  description: null, imageUrl: null, price: 0.75, coinPrice: 0.681818, pointsReward: 7, isSpecial: false, membersOnly: false,
  availableStock: 10, reservableUnits: 3, ...otros,
})

function abrir() {
  render(
    <QueryClientProvider client={createQueryClient()}>
      <ShopPage />
    </QueryClientProvider>,
  )
}

test('muestra lo del turno elegido, cuánto se puede llevar y desde cuándo se pide', async () => {
  const llamadas = fakeApi({
    'GET /api/public/locations': ok([{ id: 'e1', name: 'UE Otavalo', address: null }]),
    'GET /api/public/locations/e1/turns': ok([turno('m', 'Mediodía', -5), turno('t', 'Tarde', 120)]),
    'GET /api/public/catalog': ok([producto('m', 'Galletas'), producto('t', 'Jugo', { isSpecial: true })]),
  })
  abrir()
  expect(await screen.findByText('Galletas')).toBeVisible()
  expect(screen.getByText('Quedan 10, puedes llevar 3')).toBeVisible()
  expect(screen.queryByText('Jugo')).not.toBeInTheDocument()
  expect(screen.queryByText(/se pide desde las/)).not.toBeInTheDocument()

  await userEvent.click(screen.getByRole('radio', { name: /Tarde/ }))
  expect(await screen.findByText('Jugo')).toBeVisible()
  expect(screen.getByText(/se pide desde las/)).toBeVisible()
  expect(screen.getByText('0,681818 TC')).toBeVisible()
  expect(llamadas.at(-1)?.path).toContain('locationId=e1&at=')
})

test('si hoy no quedan turnos, lo dice', async () => {
  fakeApi({
    'GET /api/public/locations': ok([{ id: 'e1', name: 'UE Otavalo', address: null }]),
    'GET /api/public/locations/e1/turns': ok([]),
  })
  abrir()
  expect(await screen.findByText(/ya no quedan turnos en UE Otavalo/)).toBeVisible()
})
