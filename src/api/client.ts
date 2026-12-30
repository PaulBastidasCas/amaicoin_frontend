import { freshToken, replaceToken } from '@/session/store'
import { ApiError } from './errors'
import { send, type Method, type RequestOptions } from './http'

const SIN_SESION = /^\/api\/(public|guest|auth)\//

async function call<T>(method: Method, path: string, options?: RequestOptions): Promise<T> {
  if (SIN_SESION.test(path)) return send<T>(method, path, options)

  const { token, userId } = await freshToken()
  try {
    return await send<T>(method, path, { ...options, token })
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error
    // El backend rechaza un JWT antes de hacer nada, así que repetir la petición no duplica un pedido.
    const otro = await replaceToken(token)
    if (otro.userId !== userId) throw new ApiError(401, 'SESSION_CHANGED', 'Ingresó otra persona: vuelve a intentarlo')
    return send<T>(method, path, { ...options, token: otro.token })
  }
}

/** La única puerta a la API: agrega la sesión donde hace falta y convierte cualquier falla en un ApiError. */
export const api = {
  get: <T>(path: string, options?: Omit<RequestOptions, 'body'>) => call<T>('GET', path, options),
  post: <T = void>(path: string, body?: unknown, options?: RequestOptions) => call<T>('POST', path, { ...options, body }),
  put: <T = void>(path: string, body?: unknown, options?: RequestOptions) => call<T>('PUT', path, { ...options, body }),
  delete: <T = void>(path: string, options?: RequestOptions) => call<T>('DELETE', path, options),
}

/** Un formulario con archivo, como espera Spring: los datos en JSON y la imagen aparte. */
export function multipart(data: unknown, fileName: string, file: Blob): FormData {
  const formulario = new FormData()
  formulario.set('data', new Blob([JSON.stringify(data)], { type: 'application/json' }))
  formulario.set(fileName, file)
  return formulario
}

/** Un archivo solo, sin datos. */
export function filePart(fileName: string, file: Blob): FormData {
  const formulario = new FormData()
  formulario.set(fileName, file)
  return formulario
}
