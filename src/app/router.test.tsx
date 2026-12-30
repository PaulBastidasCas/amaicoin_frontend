import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { expect, test, vi } from 'vitest'
import { createQueryClient } from '@/api/queryClient'
import { start } from '@/session/store'
import { fakeApi, noSession, ok, problem, sessionOf } from '@/test/fakeApi'
import { modules, screens } from './modules'
import { routes } from './router'

const CONFIG = ok({ passwordLogin: true })

async function abrir(direccion: string) {
  vi.stubGlobal('scrollTo', vi.fn())
  await start()
  const router = createMemoryRouter(routes, { initialEntries: [direccion] })
  render(
    <QueryClientProvider client={createQueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
  return router
}

test('sin sesión se pide ingresar, y después se llega a donde se quería ir', async () => {
  fakeApi({ 'POST /api/auth/refresh': noSession, 'GET /api/public/config': CONFIG, 'POST /api/auth/login': ok(sessionOf('STUDENT')) })
  const router = await abrir('/pedidos')
  await userEvent.type(await screen.findByLabelText('Correo'), 'ana@gmail.com')
  await userEvent.type(screen.getByLabelText('Contraseña'), 'una clave larga')
  await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))
  expect(await screen.findByRole('heading', { name: 'Mis pedidos' })).toBeVisible()
  expect(router.state.location.pathname).toBe('/pedidos')
})

test('una contraseña incorrecta muestra el texto del backend', async () => {
  fakeApi({
    'POST /api/auth/refresh': noSession,
    'GET /api/public/config': CONFIG,
    'POST /api/auth/login': problem(401, 'INVALID_CREDENTIALS', 'Correo o contraseña incorrectos.'),
  })
  await abrir('/ingresar')
  await userEvent.type(await screen.findByLabelText('Correo'), 'ana@gmail.com')
  await userEvent.type(screen.getByLabelText('Contraseña'), 'otra{Enter}')
  expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos.')
})

test.each([
  ['STUDENT', '/admin/pagos', false],
  ['STUDENT', '/vendedor', false],
  ['VENDOR', '/vendedor/caja', true],
  ['VENDOR', '/admin/pagos', false],
  ['ADMIN', '/admin/pagos', true],
  ['ADMIN', '/vendedor', true],
  ['ADMIN', '/billetera', false],
] as const)('%s en %s: %s', async (rol, direccion, entra) => {
  fakeApi({ 'POST /api/auth/refresh': ok(sessionOf(rol)) })
  await abrir(direccion)
  const titulo = entra ? (screens.find(({ path }) => path === direccion)?.title ?? 'sin pantalla') : 'Esta sección no es para tu cuenta'
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(titulo)
})

test('sin conexión no manda a ingresar: ofrece reintentar', async () => {
  fakeApi({ 'POST /api/auth/refresh': new TypeError('Failed to fetch') })
  await abrir('/pedidos')
  expect(await screen.findByRole('button', { name: 'Reintentar' })).toBeVisible()
})

test('salir lleva a ingresar, y si falla lo dice y la sesión sigue', async () => {
  const salidas = [problem(503, 'BUSY', 'La base está ocupada'), new Response(null, { status: 204 })]
  fakeApi({
    'POST /api/auth/refresh': ok(sessionOf('STUDENT')),
    'POST /api/auth/logout': () => salidas.shift() ?? new Error('de más'),
    'GET /api/public/config': CONFIG,
  })
  await abrir('/pedidos')
  await userEvent.click(await screen.findByRole('button', { name: 'Salir' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('La base está ocupada')
  await userEvent.click(screen.getByRole('button', { name: 'Salir' }))
  expect(await screen.findByLabelText('Contraseña')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Salir' })).not.toBeInTheDocument()
})

test('existen las direcciones que el backend escribe en sus correos', () => {
  for (const path of ['/cuenta/confirmar', '/cuenta/desbloquear', '/cuenta/nueva-contrasena', '/billetera/nuevo-pin']) {
    expect(screens.find((pantalla) => pantalla.path === path)?.access).toBe('public')
  }
})

test('ninguna dirección se repite, y todas se abren aunque falte hacerlas', async () => {
  const direcciones = screens.map(({ path }) => path)
  expect(new Set(direcciones).size).toBe(direcciones.length)

  fakeApi({ 'POST /api/auth/refresh': ok(sessionOf('ADMIN')) })
  await abrir('/mapa')
  for (const { title } of modules) expect(await screen.findByRole('heading', { name: new RegExp(`^${title}: `) })).toBeVisible()
  expect(screen.getAllByRole('listitem')).toHaveLength(direcciones.length)
})
