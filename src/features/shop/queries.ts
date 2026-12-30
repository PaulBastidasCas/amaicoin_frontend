import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'
import type { CatalogProduct, LocationSummary, UpcomingTurn } from '@/api/types'
import { useUser } from '@/session/useSession'

const CADA_MINUTO = 60_000

export function useLocations() {
  return useQuery({
    queryKey: ['public', 'locations'],
    queryFn: ({ signal }) => api.get<LocationSummary[]>('/api/public/locations', { signal }),
  })
}

/** Los turnos de hoy que no han terminado. Se vuelve a preguntar: uno empieza y otro termina con la página abierta. */
export function useTurns(locationId: string | undefined) {
  return useQuery({
    queryKey: ['public', 'turns', locationId],
    queryFn: ({ signal }) => api.get<UpcomingTurn[]>(`/api/public/locations/${locationId}/turns`, { signal }),
    enabled: locationId !== undefined,
    refetchInterval: CADA_MINUTO,
  })
}

/** Lo que hay en el carrito de ese turno. Con cuenta de estudiante trae además lo del Pase y cuánto puede llevar esa persona. */
export function useActiveCatalog(locationId: string | undefined, turno: UpcomingTurn | undefined) {
  const esEstudiante = useUser()?.role === 'STUDENT'
  return useQuery({
    queryKey: ['catalog', locationId, turno?.scheduleId, esEstudiante],
    queryFn: async ({ signal }) => {
      const productos = await api.get<CatalogProduct[]>(esEstudiante ? '/api/student/catalog' : '/api/public/catalog', {
        query: { locationId, at: turno?.startsAt },
        signal,
      })
      // Dos carritos pueden atender a la misma hora.
      return productos.filter((producto) => producto.scheduleId === turno?.scheduleId)
    },
    enabled: locationId !== undefined && turno !== undefined,
    refetchInterval: CADA_MINUTO,
  })
}
