import { useSyncExternalStore } from 'react'
import type { SessionUser } from '@/api/types'
import { getSession, subscribe, type Session } from './store'

export function useSession(): Session {
  return useSyncExternalStore(subscribe, getSession)
}

/** Quien ingresó, o `null`. El menú depende de su rol, pero los permisos los decide el backend. */
export function useUser(): SessionUser | null {
  const sesion = useSession()
  return sesion.status === 'open' ? sesion.user : null
}
