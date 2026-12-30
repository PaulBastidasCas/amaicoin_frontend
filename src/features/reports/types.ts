import type { PaymentMethod, ProductType } from '@/api/types'

/** Lo vendido de un producto, por la app y sin ella. Sin costo registrado, no hay margen. */
export interface ProductSales {
  productName: string
  productType: ProductType
  appUnits: number
  directUnits: number
  revenueUsd: number
  costUsd: number | null
  marginUsd: number | null
}

export interface RealRevenueRow {
  businessDate: string
  cartId: string
  cartName: string
  locationName: string
  paymentMethod: PaymentMethod
  totalOrdersDelivered: number
  goodsRevenue: number
  realRevenue: number
}

/** Una regla que mantiene sana la economía. `currentValue` explica cómo está hoy. */
export interface Guardrail {
  number: number
  rule: string
  currentValue: string
  status: Status
}

export type Status = 'OK' | 'REVIEW' | 'ALERT' | 'NO_DATA'

/** Los indicadores de un mes con entregas. `members`: estudiantes con el Pase. */
export interface MonthlyIndicators {
  month: string
  activeBuyers: number
  ordersDelivered: number
  avgMoneyTicketUsd: number | null
  avgStoreCoinTicketUsd: number | null
  storeCoinOrdersPct: number | null
  members: number
  newUsers: number
  referralsRewarded: number
}

/**
 * La rentabilidad de un mes, que se nombra con su primer día. `netCashUsd` es el dinero de lo entregado. Si `linesWithoutCost` no
 * es cero, el margen está inflado: hay productos vendidos sin su costo. Lo que empieza con `direct` son las ventas sin la app,
 * registradas producto por producto.
 */
export interface MonthlyProfit {
  month: string
  goodsSoldMoneyUsd: number
  goodsSoldStoreCoinUsd: number
  digitalSoldMoneyUsd: number
  passSoldUsd: number
  directSalesUsd: number
  costOfGoodsUsd: number
  directCostUsd: number
  grossMarginUsd: number
  linesWithoutCost: number
  netCashUsd: number
  storeCoinIssued: number
  storeCoinGameIssued: number
  storeCoinReferralIssued: number
  storeCoinSpent: number
  storeCoinExpired: number
}

/**
 * Lo que costaría la fidelización ese mes con los parámetros de hoy. `loyaltyCostUsd` es el costo de los productos que se
 * pagarían con monedas, y `finalMarginUsd`, lo que queda después de él.
 */
export interface Simulation {
  salesUsd: number
  grossMarginUsd: number
  passIncomeUsd: number
  coinsIssued: number
  coinsSpent: number
  coinsUnused: number
  deliveredValueUsd: number
  loyaltyCostUsd: number
  finalMarginUsd: number
  loyaltyCostPct: number | null
}

/**
 * Los supuestos de un mes. `unusedCoinsPct`: qué parte de las monedas vence o no se gasta. `extraCoins`: las que se darán en
 * juegos, rankings y códigos. `memberSalesPct`: qué parte de las ventas hacen los miembros del Pase.
 */
export interface SimulationInput {
  salesUsd: number
  grossMarginPct: number
  unusedCoinsPct: number
  extraCoins: number
  passMembers: number
  memberSalesPct: number
  paidReferrals: number
}
