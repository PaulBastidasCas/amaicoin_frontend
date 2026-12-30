import type { UserRole } from '@/api/types'

/** Clase de un registro de la bitácora. */
export type AuditCategory = 'DATA' | 'SECURITY'

export interface NewStaff {
  email: string
  fullName: string
  role: UserRole
}

export interface Active {
  active: boolean
}

export interface NewFullName {
  fullName: string
}

export interface Role {
  role: UserRole
}

/**
 * Una cuenta como la ve el administrador. `blocked`: no puede pedir, por dejar pedidos sin retirar. `emailVerified`: ya demostró
 * que ese correo es suyo. `deletedAt` viene solo si se borraron sus datos.
 */
export interface UserDetail {
  id: string
  email: string
  role: UserRole
  fullName: string
  displayName: string | null
  active: boolean
  emailVerified: boolean
  googleLinked: boolean
  blocked: boolean
  blockedAt: string | null
  blockedReason: string | null
  abandonedOrders: number
  cashSuspendedUntil: string | null
  deunaSuspendedUntil: string | null
  gamesPausedUntil: string | null
  createdAt: string
  lastLoginAt: string | null
  deletedAt: string | null
}

/** Un vendedor o un administrador, con los carritos en que atiende. */
export interface StaffAccount {
  id: string
  fullName: string
  email: string
  role: UserRole
  active: boolean
  lastLoginAt: string | null
  carts: string[]
}

/** Qué cuentas buscar; lo que falte no filtra. `text` busca en el nombre, el alias y el correo. */
export interface UserFilter {
  text?: string | null
  role?: UserRole | null
  active?: boolean | null
  blocked?: boolean | null
}

/** Una cuenta en los resultados de una búsqueda. */
export interface UserSummary {
  id: string
  fullName: string
  email: string
  role: UserRole
  active: boolean
  blocked: boolean
  createdAt: string
  lastLoginAt: string | null
}

/**
 * Una cuenta que conviene mirar: con la contraseña o el PIN bloqueados, con fallos en 24 horas o con eventos de seguridad en 30
 * días. `lockCount` son todas las veces que se ha bloqueado.
 */
export interface SecurityAccount {
  userId: string
  email: string
  publicName: string
  passwordFailures: number
  passwordLocked: boolean
  passwordLockedUntil: string | null
  pinFailures: number
  pinLocked: boolean
  pinLockedAt: string | null
  lockCount: number
  failuresLast24Hours: number
  eventsLast30Days: number
  openSessions: number
}

/**
 * Un registro de la bitácora. Sin `actorId` lo hizo el sistema. `changes` trae, por cada columna, el valor anterior y el nuevo;
 * de un dato personal solo dice que cambió.
 */
export interface AuditEntry {
  id: number
  createdAt: string
  category: AuditCategory
  action: string
  actorId: string | null
  actorName: string | null
  subjectId: string | null
  subjectName: string | null
  tableName: string | null
  rowKey: string | null
  changes: Record<string, unknown> | null
  detail: Record<string, unknown> | null
}

/** `email`: el de la cuenta, como confirmación. `balanceNote`: cómo se liquidaron sus monedas, si tenía. */
export interface Deletion {
  email: string
  balanceNote?: string | null
}

/**
 * Lo que tiene pendiente una cuenta antes de eliminar sus datos. `deunaOrders` y `openClaims` hay que resolverlos primero.
 * `openOrders`, en efectivo o TiendaCoin, se anulan solos, y `rewardsToExpire` se pierden. Si `storeCoinBalance` no es cero, hay
 * que explicar cómo se liquidó.
 */
export interface PendingMatters {
  deunaOrders: number
  openClaims: number
  openOrders: number
  rewardsToExpire: number
  storeCoinBalance: number
}
