import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import type { UserRole } from '@/api/types'
import type { Access } from '@/lib/module'
import { start } from '@/session/store'
import { useSession } from '@/session/useSession'
import { Button } from '@/ui/Button'
import { Loading } from '@/ui/Loading'
import { Page } from '@/ui/Page'

const ROLES: Record<Access, UserRole[]> = {
  public: ['STUDENT', 'VENDOR', 'ADMIN'],
  account: ['STUDENT', 'VENDOR', 'ADMIN'],
  student: ['STUDENT'],
  vendor: ['VENDOR', 'ADMIN'],
  admin: ['ADMIN'],
}

/** Evita mostrar una pantalla que no servirá. No es una barrera: los permisos los comprueba el backend en cada petición. */
export function RequireAccess({ access, children }: { access: Access; children: ReactNode }) {
  const sesion = useSession()
  const { pathname } = useLocation()

  if (sesion.status === 'loading') return <Loading />
  if (access === 'public') return children
  if (sesion.status === 'unknown') {
    return (
      <Page title="Sin conexión">
        <p>No pudimos comprobar tu sesión. No la has perdido: revisa tu conexión y vuelve a intentarlo.</p>
        <Button onClick={() => void start()}>Reintentar</Button>
      </Page>
    )
  }
  if (sesion.status === 'guest') return <Navigate to="/ingresar" state={{ from: pathname }} replace />
  if (!ROLES[access].includes(sesion.user.role)) {
    return (
      <Page title="Esta sección no es para tu cuenta">
        <p>Ingresaste como {sesion.user.fullName}. Si necesitas entrar aquí, pídele el acceso a un administrador.</p>
      </Page>
    )
  }
  return children
}
