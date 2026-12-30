import { expect, test, vi } from 'vitest'
import { clock, coins, exactCoins, money, time } from './format'
import { newRequestKey } from './requestKey'

test('los importes y las horas se escriben como en Ecuador', () => {
  expect(money(0.75)).toMatch(/^\$\s?0,75$/)
  expect(coins(12.3)).toBe('12,30 TC')
  expect(exactCoins(0.045454)).toBe('0,045454 TC')
  expect(time('2026-12-30T17:00:00Z')).toBe('12:00')
  expect(clock('06:20:00')).toBe('06:20')
})

test('la clave de una solicitud cumple lo que pide el backend, también sin HTTPS', () => {
  vi.stubGlobal('crypto', { getRandomValues: crypto.getRandomValues.bind(crypto) })
  expect(newRequestKey()).toMatch(/^[A-Za-z0-9_.:-]{16,80}$/)
  expect(newRequestKey()).not.toBe(newRequestKey())
})
