import { vi } from 'vitest'
import type { SessionResponse, UserRole } from '@/api/types'

export interface Call {
  method: string
  /** Sin el servidor, con lo que va después del «?». */
  path: string
  headers: Record<string, string>
  credentials: RequestCredentials | undefined
  body: unknown
}

type Reply = Response | Error | (() => Response | Error | Promise<Response>)

export const ok = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status })

/** Un rechazo con la forma que manda el backend. */
export const problem = (status: number, code: string, detail: string, extra: object = {}, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify({ status, code, detail, ...extra }), { status, headers })

/**
 * Hace de backend. Cada ruta se escribe como «GET /api/public/locations», sin la consulta. Devuelve la lista de las llamadas, que
 * crece con cada una. Una ruta sin respuesta hace fallar la prueba.
 */
export function fakeApi(rutas: Record<string, Reply>): Call[] {
  const llamadas: Call[] = []
  vi.stubGlobal(
    'fetch',
    vi.fn(async (direccion: string, opciones: RequestInit = {}) => {
      const path = direccion.replace('http://api.prueba', '')
      const method = opciones.method ?? 'GET'
      llamadas.push({
        method,
        path,
        headers: opciones.headers as Record<string, string>,
        credentials: opciones.credentials,
        body: typeof opciones.body === 'string' ? JSON.parse(opciones.body) : opciones.body,
      })
      const respuesta = rutas[`${method} ${path.split('?')[0]}`]
      if (!respuesta) throw new Error(`La prueba no esperaba ${method} ${path}`)
      const lista = typeof respuesta === 'function' ? await respuesta() : respuesta
      if (lista instanceof Error) throw lista
      return lista.clone()
    }),
  )
  return llamadas
}

export const sessionOf = (role: UserRole, accessToken = 'jwt-1', id = `id-${role}`): SessionResponse => ({
  accessToken,
  expiresInSeconds: 900,
  user: { id, role, fullName: 'Ana Prueba', displayName: null },
})

export const noSession = problem(401, 'SESSION_EXPIRED', 'Tu sesión terminó: vuelve a ingresar')
