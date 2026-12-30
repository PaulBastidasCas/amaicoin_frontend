import { beforeEach, expect, test, vi } from 'vitest'
import { fakeApi, noSession, ok, problem, sessionOf } from '@/test/fakeApi'

// La sesión vive en su módulo: cada prueba empieza con uno recién cargado, como al abrir la página.
let api: typeof import('./client').api
let store: typeof import('@/session/store')

beforeEach(async () => {
  vi.resetModules()
  store = await import('@/session/store')
  api = (await import('./client')).api
})

test('una ruta pública no envía ni la sesión ni la cookie', async () => {
  const llamadas = fakeApi({ 'POST /api/auth/refresh': ok(sessionOf('STUDENT')), 'GET /api/public/locations': ok([]) })
  await store.start()
  await api.get('/api/public/locations')
  expect(llamadas[1]?.headers).not.toHaveProperty('Authorization')
  expect(llamadas[1]?.credentials).toBe('omit')
})

test('renovar envía la cookie y la cabecera que exige el backend', async () => {
  const llamadas = fakeApi({ 'POST /api/auth/refresh': ok(sessionOf('STUDENT')) })
  await store.start()
  expect(llamadas[0]).toMatchObject({ credentials: 'include', headers: { 'X-AmaiCoin-Client': 'pwa' } })
  expect(store.getSession()).toMatchObject({ status: 'open', token: 'jwt-1' })
})

test('varias peticiones a la vez con el JWT vencido lo renuevan una sola vez', async () => {
  let jwt = 0
  const llamadas = fakeApi({
    'POST /api/auth/refresh': () => ok(sessionOf('STUDENT', `jwt-${++jwt}`)),
    'GET /api/student/wallet': ok({}),
  })
  await store.start()
  vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 14.8 * 60_000)
  await Promise.all([api.get('/api/student/wallet'), api.get('/api/student/wallet'), api.get('/api/student/wallet')])
  expect(llamadas.filter(({ path }) => path === '/api/auth/refresh')).toHaveLength(2) // al abrir, y una más
  expect(llamadas.at(-1)?.headers.Authorization).toBe('Bearer jwt-2')
})

test('si el backend rechaza el JWT, lo renueva y repite la petición una vez', async () => {
  let jwt = 0
  let intentos = 0
  const llamadas = fakeApi({
    'POST /api/auth/refresh': () => ok(sessionOf('STUDENT', `jwt-${++jwt}`)),
    'POST /api/student/orders': () => (++intentos === 1 ? problem(401, 'UNAUTHENTICATED', 'Ingresa para continuar') : ok({ id: 'x' }, 201)),
  })
  await store.start()
  await expect(api.post('/api/student/orders', { requestKey: 'k' })).resolves.toEqual({ id: 'x' })
  expect(llamadas.at(-1)).toMatchObject({ body: { requestKey: 'k' }, headers: { Authorization: 'Bearer jwt-2' } })
})

test('una petición de una persona no se repite con la sesión de otra', async () => {
  const sesiones = [sessionOf('STUDENT', 'jwt-ana', 'ana'), sessionOf('STUDENT', 'jwt-eva', 'eva')]
  const llamadas = fakeApi({
    'POST /api/auth/refresh': () => ok(sesiones.shift()),
    'POST /api/student/orders': problem(401, 'UNAUTHENTICATED', 'Ingresa para continuar'),
  })
  await store.start()
  await expect(api.post('/api/student/orders', {})).rejects.toMatchObject({ code: 'SESSION_CHANGED' })
  expect(llamadas.filter(({ path }) => path === '/api/student/orders')).toHaveLength(1)
})

test('sin cookie queda como invitado; sin conexión, no se sabe', async () => {
  fakeApi({ 'POST /api/auth/refresh': noSession })
  await store.start()
  expect(store.getSession().status).toBe('guest')
  fakeApi({ 'POST /api/auth/refresh': new TypeError('Failed to fetch') })
  await store.start()
  expect(store.getSession().status).toBe('unknown')
})

test('quedarse sin conexión al renovar no cierra la sesión', async () => {
  fakeApi({ 'POST /api/auth/refresh': ok(sessionOf('STUDENT')) })
  await store.start()
  fakeApi({ 'POST /api/auth/refresh': new TypeError('Failed to fetch') })
  vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 20 * 60_000)
  await expect(api.get('/api/student/wallet')).rejects.toMatchObject({ code: 'NETWORK' })
  expect(store.getSession().status).toBe('open')
})

test('un error trae el código, el texto del backend, los campos y la espera', async () => {
  fakeApi({
    'POST /api/guest/orders': problem(429, 'TOO_MANY_REQUESTS', 'Espera un momento', { errors: [{ field: 'items[0].quantity', message: 'x' }] }, { 'Retry-After': '30' }),
    'GET /api/public/config': new Response('<html>Portal de la red</html>', { status: 502 }),
  })
  await expect(api.post('/api/guest/orders', {})).rejects.toMatchObject({
    status: 429,
    code: 'TOO_MANY_REQUESTS',
    message: 'Espera un momento',
    retryAfter: 30,
    errors: [{ field: 'items[0].quantity' }],
    isTemporary: true,
  })
  await expect(api.get('/api/public/config')).rejects.toMatchObject({ status: 502, code: 'BAD_RESPONSE' })
})

test('una respuesta vacía no es un error', async () => {
  fakeApi({ 'POST /api/auth/links': new Response(null, { status: 202 }) })
  await expect(api.post('/api/auth/links', {})).resolves.toBeUndefined()
})

test('salir cierra la sesión aquí', async () => {
  fakeApi({ 'POST /api/auth/refresh': ok(sessionOf('STUDENT')), 'POST /api/auth/logout': new Response(null, { status: 204 }) })
  await store.start()
  await store.logout()
  expect(store.getSession().status).toBe('guest')
})
