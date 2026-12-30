import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './errors'

const REINTENTOS = 2
const ESPERA_MAXIMA = 10 // segundos: si el backend pide más, se le dice a la persona en lugar de dejarla esperando

/** Las consultas se repiten solo si pueden salir bien. Los cambios, nunca solos: cada pantalla decide y reusa su requestKey. */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5_000, // lo mismo que el backend recuerda lo público
        retry: (veces, error) =>
          veces < REINTENTOS && error instanceof ApiError && error.isTemporary && (error.retryAfter ?? 0) <= ESPERA_MAXIMA,
        retryDelay: (veces, error) =>
          error instanceof ApiError && error.retryAfter ? error.retryAfter * 1000 : 1_000 * 2 ** veces,
      },
      mutations: { retry: false },
    },
  })
}
