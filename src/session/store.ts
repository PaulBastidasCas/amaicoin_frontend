import { ApiError } from '@/api/errors'
import { send } from '@/api/http'
import type { SessionResponse, SessionUser } from '@/api/types'

/**
 * La sesión de esta pestaña (RF-AUT-04). El JWT vive solo en la memoria; el refresh token, en una cookie que JavaScript no puede
 * leer. Al abrir la página se renueva con esa cookie, y otra vez cuando el JWT está por vencer.
 */
export type Session =
  | { status: 'loading' }
  | { status: 'guest' }
  /** No se sabe si tenía sesión: no hubo cómo preguntarle al backend. No se trata como si hubiera salido. */
  | { status: 'unknown' }
  | { status: 'open'; user: SessionUser; token: string; expiresAt: number }

type Aviso = { type: 'closed' } | { type: 'opened'; userId: string }

const MARGEN = 30_000 // se renueva antes de que venza en el camino
const CANDADO = 'amaicoin-session'

let actual: Session = { status: 'loading' }
let enCurso: Promise<void> | null = null
const oyentes = new Set<() => void>()
const pestanas = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CANDADO)

export const getSession = (): Session => actual

export function subscribe(oyente: () => void): () => void {
  oyentes.add(oyente)
  return () => oyentes.delete(oyente)
}

function set(nueva: Session): void {
  actual = nueva
  oyentes.forEach((oyente) => oyente())
}

function open(respuesta: SessionResponse): void {
  set({
    status: 'open',
    user: respuesta.user,
    token: respuesta.accessToken,
    expiresAt: Date.now() + respuesta.expiresInSeconds * 1000,
  })
}

/** Una sola pestaña a la vez cambia la cookie (SAD 5.5.9). Sin HTTPS, como al probar en un teléfono, el navegador no trae candados. */
function porTurnos<T>(accion: () => Promise<T>): Promise<T> {
  return navigator.locks ? navigator.locks.request(CANDADO, accion) : accion()
}

/**
 * Pide otro JWT con la cookie. Si muchas peticiones lo necesitan a la vez, se pide uno. Termina bien también cuando ya no hay
 * sesión: queda como `guest`. Solo falla si no se pudo preguntar.
 */
export function renew(): Promise<void> {
  enCurso ??= porTurnos(async () => {
    try {
      open(await send<SessionResponse>('POST', '/api/auth/refresh', { withCookie: true }))
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        set({ status: 'guest' })
        return
      }
      if (actual.status !== 'open') set({ status: 'unknown' })
      throw error
    }
  }).finally(() => {
    enCurso = null
  })
  return enCurso
}

/** Al abrir la página y al tocar «Reintentar». */
export async function start(): Promise<void> {
  set({ status: 'loading' })
  await renew().catch(() => undefined) // ya quedó como unknown
}

function login(path: string, body: unknown): Promise<void> {
  return porTurnos(async () => {
    const respuesta = await send<SessionResponse>('POST', path, { body, withCookie: true })
    open(respuesta)
    avisar({ type: 'opened', userId: respuesta.user.id })
  })
}

export const loginWithPassword = (email: string, password: string) => login('/api/auth/login', { email, password })
export const loginWithGoogle = (idToken: string) => login('/api/auth/google', { idToken })

/** Si no hay conexión falla y la sesión sigue: la cookie todavía serviría a quien tome el teléfono. */
export function logout(): Promise<void> {
  return porTurnos(async () => {
    await send('POST', '/api/auth/logout', { withCookie: true })
    set({ status: 'guest' })
    avisar({ type: 'closed' })
  })
}

/** El JWT para una petición, renovado si está por vencer. */
export async function freshToken(): Promise<{ token: string; userId: string }> {
  if (actual.status !== 'open' || actual.expiresAt - MARGEN < Date.now()) await renew()
  return currentToken()
}

/** El backend rechazó ese JWT: devuelve otro, salvo que ya se haya cambiado mientras tanto. */
export async function replaceToken(rechazado: string): Promise<{ token: string; userId: string }> {
  if (actual.status !== 'open' || actual.token === rechazado) await renew()
  return currentToken()
}

function currentToken(): { token: string; userId: string } {
  if (actual.status !== 'open') throw new ApiError(401, 'SESSION_EXPIRED', 'Tu sesión terminó: vuelve a ingresar')
  return { token: actual.token, userId: actual.user.id }
}

function avisar(aviso: Aviso): void {
  pestanas?.postMessage(aviso)
}

// Otra pestaña ingresó o salió. La cookie es una sola, así que esta debe seguirla.
pestanas?.addEventListener('message', ({ data }: MessageEvent<Aviso>) => {
  if (data.type === 'closed') set({ status: 'guest' })
  else if (actual.status !== 'open' || actual.user.id !== data.userId) void renew().catch(() => undefined)
})
