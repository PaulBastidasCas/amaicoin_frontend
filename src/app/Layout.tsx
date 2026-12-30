import { Suspense, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import type { UserRole } from '@/api/types'
import { logout } from '@/session/store'
import { useUser } from '@/session/useSession'
import { ErrorNotice } from '@/ui/ErrorNotice'
import { Loading } from '@/ui/Loading'
import { OfflineNotice } from './OfflineNotice'
import styles from './Layout.module.css'

interface Item {
  to: string
  label: string
}

const SIN_CUENTA: Item[] = [
  { to: '/', label: 'Tienda' },
  { to: '/promociones', label: 'Promociones' },
  { to: '/pedido-sin-cuenta', label: 'Mi pedido' },
  { to: '/ingresar', label: 'Ingresar' },
]

/** Cinco como mucho: es la barra de abajo de un teléfono. */
const MENU: Record<UserRole, Item[]> = {
  STUDENT: [
    { to: '/', label: 'Tienda' },
    { to: '/pedidos', label: 'Pedidos' },
    { to: '/juegos', label: 'Juegos' },
    { to: '/billetera', label: 'Billetera' },
    { to: '/cuenta', label: 'Cuenta' },
  ],
  VENDOR: [
    { to: '/vendedor', label: 'Por retirar' },
    { to: '/vendedor/ventas', label: 'Venta directa' },
    { to: '/vendedor/caja', label: 'Caja' },
    { to: '/cuenta', label: 'Cuenta' },
  ],
  ADMIN: [
    { to: '/admin/pagos', label: 'Pagos' },
    { to: '/admin', label: 'Panel' },
    { to: '/vendedor', label: 'Por retirar' },
    { to: '/cuenta', label: 'Cuenta' },
  ],
}

export function Layout() {
  const usuario = useUser()
  const [falloAlSalir, setFalloAlSalir] = useState<unknown>(null)
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#contenido">
        Ir al contenido
      </a>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          AmaiCoin
        </Link>
        {usuario && (
          <>
            <span className={styles.who}>{usuario.displayName ?? usuario.fullName}</span>
            <button type="button" className={styles.exit} onClick={() => void logout().catch(setFalloAlSalir)}>
              Salir
            </button>
          </>
        )}
      </header>
      <nav className={styles.nav} aria-label="Principal">
        {(usuario ? MENU[usuario.role] : SIN_CUENTA).map(({ to, label }) => (
          <NavLink key={to} to={to} end className={styles.link}>
            {label}
          </NavLink>
        ))}
      </nav>
      <main id="contenido" className={styles.main} tabIndex={-1}>
        <OfflineNotice />
        {usuario && falloAlSalir !== null && <ErrorNotice error={falloAlSalir} />}
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <ScrollRestoration />
    </div>
  )
}
