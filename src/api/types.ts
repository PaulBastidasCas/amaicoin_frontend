/**
 * Los tipos que usa más de un módulo. Los de uno solo van en su types.ts. Todos salen de los records de Java y se llaman igual que
 * allá (CatalogProduct es ActiveCatalogRow). `| null` es lo que la base puede dejar vacío, que OpenAPI no dice. Si el backend cambia,
 * `npm run tipos` escribe schema.d.ts con toda la API, para comparar.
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

/** Las páginas empiezan en 0. Trae 100 filas como mucho. */
export type PageQuery = { page?: number; size?: number }

// Compartidos por varios módulos

/** Cómo quedó un pedido, sin datos del cliente. */
export interface OrderTicketRow {
  orderId: string
  orderCode: string
  status: OrderStatus
  totalAmount: number
  totalCoins: number | null
  paymentMethod: PaymentMethod
}

/** Rareza de un ítem de avatar. */
export type AvatarRarity = 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'

/** Por qué se anuló un pedido. */
export type CancelReason =
  | 'INVALID_RECEIPT'
  | 'CUSTOMER_REQUEST'
  | 'OUT_OF_STOCK'
  | 'NOT_VERIFIED_IN_TIME'
  | 'NO_SERVICE'
  | 'UNCLAIMED'
  | 'NOT_PAID'
  | 'ADMIN'

/** Dificultad de un juego, de menor a mayor. */
export type GameDifficulty = 'EASY' | 'MEDIUM' | 'HARD'

/** Estados de un pedido. Entregado, anulado y no retirado son finales. */
export type OrderStatus = 'PENDING_VERIFICATION' | 'PENDING_CASH' | 'VERIFIED' | 'DELIVERED' | 'CANCELLED' | 'ABANDONED'

/** Con qué se paga un pedido. */
export type PaymentMethod = 'DEUNA' | 'CASH' | 'STORE_COIN'

/** Qué es un producto y cómo se entrega. */
export type ProductType = 'PHYSICAL' | 'DIGITAL_HEART' | 'DIGITAL_SPIN' | 'AVATAR_ITEM' | 'PASS' | 'CHARACTER_CHANGE'

/** En qué va el reclamo de un comprobante rechazado. */
export type ReceiptClaimStatus = 'OPEN' | 'PAYMENT_FOUND' | 'HONEST_MISTAKE' | 'REJECTED'

/** Cómo se devolvió lo pagado. */
export type RefundMethod = 'DEUNA' | 'CASH' | 'STORE_COIN'

/** De dónde salió un premio o una prenda. */
export type RewardSource =
  | 'DEFAULT'
  | 'PURCHASE'
  | 'DAILY_ROULETTE'
  | 'WEEKLY_RANKING'
  | 'MONTHLY_AVATAR_RANKING'
  | 'GAME_RANKING'
  | 'PHYSICAL_CODE'
  | 'ADMIN_GRANT'
  | 'GAME'
  | 'PASS'

/** En qué va un premio físico. */
export type RewardStatus = 'AVAILABLE' | 'RESERVED' | 'CLAIMED' | 'EXPIRED'

/** Una versión publicada. Con `sha256` cualquiera comprueba que el archivo no cambió. */
export interface PublishedDocument {
  code: string
  version: number
  title: string
  url: string
  sha256: string
  publishedAt: string
}

/** Un premio físico. Para retirarlo, su `id` va en un pedido como `rewardId`. */
export interface PhysicalReward {
  id: string
  productId: string
  productName: string
  imageUrl: string | null
  source: RewardSource
  status: RewardStatus
  createdAt: string
  expiresAt: string | null
  claimedAt: string | null
}
