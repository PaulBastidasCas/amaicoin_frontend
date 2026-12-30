/** El premio que sorteó la base. Sin `productId`, no ganó nada. */
export interface SpinRow {
  prizeId: string
  prizeLabel: string
  prizeTier: string | null
  productId: string | null
  quantity: number
  usedFreeSpin: boolean
  dailyStreak: number
}

/** Sin `expiresAt`, el código no vence. */
export interface CodeChange {
  active: boolean
  expiresAt?: string | null
}

export interface NewCodes {
  codes: string[]
}

/**
 * Un lote de códigos iguales. Cada uno da `quantity` unidades de un producto digital o `storeCoin`, no los dos. Con
 * `maxRedemptions` mayor que 1 es una campaña: un mismo código sirve para varios estudiantes, una vez cada uno.
 */
export interface CodeBatch {
  productId?: string | null
  storeCoin?: number | null
  count: number
  quantity: number
  maxRedemptions: number
  expiresAt?: string | null
  prefix: string
}

/** Un código como lo ve el administrador. */
export interface CodeDetail {
  id: string
  code: string
  productId: string | null
  quantity: number
  storeCoin: number | null
  maxRedemptions: number
  redemptions: number
  active: boolean
  expiresAt: string | null
  createdAt: string
}

export interface RewardExtension {
  days: number
  note: string
}

export interface RewardGranted {
  granted: boolean
}

/**
 * Regalar un producto: uno físico queda por retirar; corazones, giros o una prenda llegan al instante. Repetir `requestKey` no lo
 * entrega dos veces.
 */
export interface RewardGrant {
  userId: string
  productId: string
  quantity: number
  note: string
  requestKey: string
}

/** `extra`: usar un giro ganado en lugar del gratis. Se dice siempre, para no gastarlo sin querer. */
export interface Spin {
  extra: boolean
}

/** Un giro ya hecho. */
export interface PastSpin {
  id: string
  createdAt: string
  free: boolean
  prizeLabel: string
}

/** Un premio de la ruleta. Sin `productId` es «sigue participando». `weight` es su peso: uno de 20 sale el doble que uno de 10. */
export interface PrizeData {
  label: string
  tier?: string | null
  productId?: string | null
  quantity: number
  weight: number
  active: boolean
}

/** Un premio como lo ve el administrador, activo o no. */
export interface PrizeDetail {
  id: string
  label: string
  tier: string | null
  productId: string | null
  quantity: number
  weight: number
  active: boolean
}

/** La probabilidad de un premio que hoy se puede entregar. Entre todos suman 100. */
export interface PrizeOdds {
  prizeId: string
  label: string
  tier: string | null
  productId: string | null
  quantity: number | null
  probabilityPct: number
}
