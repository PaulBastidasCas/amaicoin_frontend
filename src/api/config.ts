import { useQuery } from '@tanstack/react-query'
import { api } from './client'
import type { PublicConfig } from './types'

/** Las reglas vigentes: límites, a dónde transferir y qué se puede hacer sin cuenta. Las cambia el administrador en caliente. */
export function usePublicConfig() {
  return useQuery({
    queryKey: ['public', 'config'],
    queryFn: ({ signal }) => api.get<PublicConfig>('/api/public/config', { signal }),
    staleTime: 60_000,
  })
}
