/**
 * Lo que usan las pantallas ya hechas, copiado de los records del backend. Con el backend encendido, `npm run tipos` escribe
 * schema.d.ts con toda la API: desde ahí, cada tipo nuevo se toma de `components['schemas']` y no se escribe a mano (DA-130).
 *
 * Los UUID, las fechas y las horas viajan como texto; los importes, como número.
 */

export type UserRole = 'STUDENT' | 'VENDOR' | 'ADMIN'

export interface SessionUser {
  id: string
  role: UserRole
  fullName: string
  displayName: string | null
}

export interface SessionResponse {
  accessToken: string
  expiresInSeconds: number
  user: SessionUser
}

/** GET /api/public/config: las reglas vigentes. Ningún límite se escribe en la PWA. */
export interface PublicConfig {
  /** null: el administrador no ha puesto la cuenta, y no se ofrece pagar con DeUna. */
  deuna: { accountName: string | null; phone: string | null; qrImageUrl: string | null } | null
  limits: {
    studentUnits: number
    newAccountUnits: number
    guestUnits: number
    openOrders: number
    openCashOrders: number
    preorderDays: number
    orderWindowMinutes: number
    deunaHoldMinutes: number
  }
  cashPolicy: { missedToSuspend: number; suspensionDays: number; missedToBlock: number; windowDays: number }
  coinName: string
  coinUsdValue: number
  /** null: nunca se pide el PIN. */
  pinThresholdTc: number | null
  guestOrders: boolean
  passwordLogin: boolean
  passwordMinLength: number
}

export interface LocationSummary {
  id: string
  name: string
  address: string | null
}

/** Un turno de hoy que no ha terminado. */
export interface UpcomingTurn {
  scheduleId: string
  slotName: string
  serviceDate: string
  startTime: string
  endTime: string
  startsAt: string
  /** Desde cuándo se pide: antes, se muestra la hora en lugar del botón (RF-PED-01.25). */
  ordersOpenAt: string
  cartId: string
  cartName: string
  cashPickupUntil: string
  paidPickupUntil: string
}

export interface CatalogProduct {
  cartId: string
  cartName: string
  scheduleId: string
  slotName: string
  startTime: string
  endTime: string
  productId: string
  productName: string
  description: string | null
  imageUrl: string | null
  price: number
  coinPrice: number
  pointsReward: number
  /** Solo se paga con TiendaCoin. */
  isSpecial: boolean
  membersOnly: boolean
  availableStock: number
  /** Cuántas puede apartar quien consulta: pedir más responde AP013. */
  reservableUnits: number
}

export interface PageResponse<T> {
  items: T[]
  page: number
  hasNext: boolean
}
