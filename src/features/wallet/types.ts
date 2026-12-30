/** Lo que entregó un código físico: un producto digital o TiendaCoin. */
export interface RedeemedCodeRow {
  code: string
  productId: string | null
  productName: string | null
  quantity: number
  storeCoin: number | null
}

/** Motivo de un movimiento de TiendaCoin. */
export type CoinReason =
  | 'PURCHASE_CASHBACK'
  | 'PASS_BONUS'
  | 'PASS_REWARD'
  | 'REFERRAL_BONUS'
  | 'GAME_REWARD'
  | 'WEEKLY_RANKING'
  | 'MONTHLY_AVATAR_RANKING'
  | 'GAME_RANKING'
  | 'PHYSICAL_CODE'
  | 'ORDER_PAYMENT'
  | 'ORDER_PAYMENT_REFUND'
  | 'CHARACTER_CHANGE'
  | 'EXPIRED'
  | 'ADMIN_GRANT'
  | 'ADMIN_ADJUSTMENT'

/** Saldos de la billetera de juego. */
export type WalletCurrency = 'POINTS' | 'HEARTS' | 'SPINS' | 'CHARACTER_CHANGES'

export interface LedgerMismatchRow {
  cache: string
  key: string
  cached: string | null
  fromLedger: string | null
}

export interface Referrer {
  code: string
}

/**
 * El programa de referidos para un estudiante. `enterCodeUntil` viene solo si todavía puede ingresar el código de quien lo
 * invitó, y `invitedBy`, solo si ya lo ingresó. `minOrderUsd` es la primera compra con dinero que premia a los dos con `bonusTc`.
 */
export interface ReferralInfo {
  referralCode: string
  enabled: boolean
  bonusTc: number
  minOrderUsd: number
  enterCodeUntil: string | null
  invitedBy: string | null
  welcomeBonusPaid: boolean
  rewardsThisMonth: number
  maxRewardsPerMonth: number
  totalEarnedTc: number
}

/** El TiendaCoin que los estudiantes todavía pueden gastar, en monedas y en dólares. */
export interface CoinLiability {
  storeCoin: number
  usd: number
}

/** El dinero de un día por un concepto. Lo devuelto viene en negativo. */
export interface MoneyFlowRow {
  businessDate: string
  concept: string
  method: string
  operations: number
  amountUsd: number
}

/**
 * Un regalo (ADMIN_GRANT, siempre suma) o una corrección (ADMIN_ADJUSTMENT, suma o resta). El estudiante ve la nota en su
 * historial. Repetir `requestKey` no lo aplica dos veces.
 */
export interface CoinAdjustment {
  userId: string
  amount: number
  reason: CoinReason
  note: string
  requestKey: string
}

/** Un movimiento de monedas: positivo si entran, negativo si salen. */
export interface CoinMovement {
  id: number
  createdAt: string
  amount: number
  reason: CoinReason
  orderCode: string | null
  gameName: string | null
  note: string | null
}

/** `applied` es falso si ese ajuste ya se había hecho. */
export interface AdjustmentResult {
  applied: boolean
  balance: number
}

/**
 * La billetera del estudiante. `gameDailyCap` es hasta cuánto puede llegar hoy jugando, según lo que compró en los últimos días.
 * `coinsExpireAt` es cuándo vence el saldo si no hay actividad. `pinConfirmedUntil` es hasta cuándo puede pagar montos altos sin
 * volver a escribir el PIN.
 */
export interface WalletSummary {
  coinName: string
  balance: number
  gameEarnedToday: number
  gameDailyCap: number
  coinsExpireAt: string | null
  memberUntil: string | null
  hasPin: boolean
  pinLocked: boolean
  pinConfirmedUntil: string | null
  termsAccepted: boolean
  ageDeclared: boolean
}

export interface Redemption {
  code: string
}

/** `applied` es falso si ese ajuste ya se había hecho. */
export interface Adjusted {
  applied: boolean
}

/**
 * Un regalo o una corrección de puntos, giros, cambios de personaje o corazones. `gameCode` va solo con los corazones, que son de
 * cada juego. Repetir `requestKey` no lo aplica dos veces.
 */
export interface WalletAdjustment {
  userId: string
  currency: WalletCurrency
  delta: number
  gameCode?: string | null
  note: string
  requestKey: string
}
