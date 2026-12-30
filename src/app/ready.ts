import { lazy, type ComponentType } from 'react'

/** Las pantallas ya hechas. Cada una se descarga cuando se abre. Las demás muestran PendingScreen. */
export const ready: Record<string, ComponentType> = {
  '/': lazy(() => import('@/features/shop/ShopPage')),
  '/ingresar': lazy(() => import('@/features/auth/LoginPage')),
}
