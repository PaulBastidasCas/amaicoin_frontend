import { account } from '@/features/account/routes'
import { auth } from '@/features/auth/routes'
import { avatar } from '@/features/avatar/routes'
import { cash } from '@/features/cash/routes'
import { dispatch } from '@/features/dispatch/routes'
import { games } from '@/features/games/routes'
import { orders } from '@/features/orders/routes'
import { pass } from '@/features/pass/routes'
import { payments } from '@/features/payments/routes'
import { prizes } from '@/features/prizes/routes'
import { products } from '@/features/products/routes'
import { reports } from '@/features/reports/routes'
import { schools } from '@/features/schools/routes'
import { settings } from '@/features/settings/routes'
import { shop } from '@/features/shop/routes'
import { users } from '@/features/users/routes'
import { wallet } from '@/features/wallet/routes'
import type { Module } from '@/lib/module'

/** Los módulos de la PWA, en el orden en que conviene hacerlos: primero lo que hace falta para vender. */
export const modules: Module[] = [
  shop,
  orders,
  payments,
  dispatch,
  cash,
  products,
  schools,
  auth,
  account,
  games,
  prizes,
  pass,
  avatar,
  wallet,
  reports,
  settings,
  users,
]

/** Todas las pantallas. De aquí salen las rutas y el menú del administrador. */
export const screens = modules.flatMap((modulo) => modulo.screens)
