import { ApiError, type FieldProblem } from './errors'

/** La forma de todos los errores del backend (application/problem+json). */
interface ProblemDetail {
  code?: string
  detail?: string
  errors?: FieldProblem[]
  errorId?: string
}

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'

export interface RequestOptions {
  /** Lo que va después del «?». Lo que falta no se envía. */
  query?: Record<string, string | number | boolean | null | undefined>
  /** Un objeto viaja como JSON; un FormData, tal cual. */
  body?: unknown
  signal?: AbortSignal
}

interface SendOptions extends RequestOptions {
  token?: string
  /** Solo las rutas de ingreso usan la cookie de la sesión. */
  withCookie?: boolean
}

const BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')
const ESPERA = 20_000
const ESPERA_CON_ARCHIVO = 90_000 // una captura con poca señal

/** Una llamada a la API, sin mirar la sesión. Las pantallas usan `api`, de client.ts. */
export async function send<T>(method: Method, path: string, options: SendOptions = {}): Promise<T> {
  const { query, body, token, withCookie = false, signal } = options
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  if (withCookie) headers['X-AmaiCoin-Client'] = 'pwa' // la exige el backend: otra página no puede agregarla

  let payload: BodyInit | undefined
  if (body instanceof FormData) {
    payload = body
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const corte = new AbortController()
  const cortar = () => corte.abort()
  signal?.addEventListener('abort', cortar, { once: true })
  if (signal?.aborted) cortar()
  const reloj = setTimeout(cortar, body instanceof FormData ? ESPERA_CON_ARCHIVO : ESPERA)
  try {
    const respuesta = await fetch(BASE + path + queryString(query), {
      method,
      headers,
      body: payload,
      credentials: withCookie ? 'include' : 'omit',
      cache: 'no-store',
      signal: corte.signal,
    })
    const texto = await respuesta.text()
    if (!respuesta.ok) throw problem(respuesta, texto)
    return (texto ? parse(texto) : undefined) as T
  } catch (error) {
    if (error instanceof ApiError || signal?.aborted) throw error
    throw new ApiError(0, 'NETWORK', 'No pudimos conectarnos. Revisa tu conexión y vuelve a intentarlo.')
  } finally {
    clearTimeout(reloj)
    signal?.removeEventListener('abort', cortar)
  }
}

function queryString(query: RequestOptions['query']): string {
  const datos = new URLSearchParams()
  for (const [nombre, valor] of Object.entries(query ?? {})) {
    if (valor !== null && valor !== undefined) datos.set(nombre, String(valor))
  }
  return datos.size > 0 ? `?${datos}` : ''
}

function parse(texto: string): unknown {
  try {
    return JSON.parse(texto)
  } catch {
    throw new ApiError(502, 'BAD_RESPONSE', 'El servidor respondió algo que no entendemos. Vuelve a intentarlo en un momento.')
  }
}

function problem(respuesta: Response, texto: string): ApiError {
  let datos: ProblemDetail = {}
  try {
    datos = (JSON.parse(texto) as ProblemDetail | null) ?? {}
  } catch {
    // Un proxy o una red con portal responden HTML: queda el mensaje general.
  }
  const espera = Number(respuesta.headers.get('Retry-After') ?? Number.NaN)
  return new ApiError(
    respuesta.status,
    datos.code ?? 'BAD_RESPONSE',
    datos.detail ?? 'El servidor no pudo atender la petición. Vuelve a intentarlo en un momento.',
    { errors: datos.errors, errorId: datos.errorId, retryAfter: Number.isFinite(espera) ? espera : undefined },
  )
}
