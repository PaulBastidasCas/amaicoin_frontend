import { useQuery } from '@tanstack/react-query'
import type { UpcomingTurn } from '@/api/types'
import { useUser } from '@/session/useSession'
import { catalogApi, locationsApi } from './api'

const CADA_MINUTO = 60_000

export function useLocations() {
  return useQuery({
    queryKey: ['public', 'locations'],
    queryFn: ({ signal }) => locationsApi.list(signal),
  })
}

/** Los turnos de hoy que no han terminado. Se vuelve a preguntar: uno empieza y otro termina con la página abierta. */
export function useTurns(locationId: string) {
  return useQuery({
    queryKey: ['public', 'turns', locationId],
    queryFn: ({ signal }) => locationsApi.turns(locationId, signal),
    refetchInterval: CADA_MINUTO,
  })
}

/** Lo que hay en el carrito de ese turno. Con cuenta de estudiante trae además lo del Pase y cuánto puede llevar esa persona. */
export function useActiveCatalog(locationId: string, turno: UpcomingTurn) {
  const esEstudiante = useUser()?.role === 'STUDENT'
  return useQuery({
    queryKey: ['catalog', locationId, turno.scheduleId, esEstudiante],
    queryFn: async ({ signal }) => {
      const pedir = esEstudiante ? catalogApi.forStudent : catalogApi.forGuest
      const productos = await pedir({ locationId, at: turno.startsAt }, signal)
      // Dos carritos pueden atender a la misma hora.
      return productos.filter((producto) => producto.scheduleId === turno.scheduleId)
    },
    refetchInterval: CADA_MINUTO,
  })
}
