/** El efectivo y cada producto de `products-to-count`, con 0 si no queda ninguno. */
export interface Closing {
  countedAmount: number
  products: CountedProduct[]
  note?: string | null
}

export interface Opening {
  scheduleId: string
  openingAmount: number
}

/** `requestKey` la genera la PWA una vez por venta: un doble toque no la registra dos veces. */
export interface NewSale {
  cashSessionId: string
  items: SaleLine[]
  requestKey: string
}

export interface Voiding {
  note: string
}

/** Una caja. `directSalesAmount` es lo vendido sin la app, que se registra producto por producto. */
export interface CashSessionSummary {
  id: string
  businessDate: string
  cartId: string
  cartName: string
  locationName: string
  scheduleId: string
  slotName: string
  startTime: string
  endTime: string
  open: boolean
  openingAmount: number
  appCashAmount: number
  appCashOrders: number
  directSalesAmount: number
  expectedAmount: number
  countedAmount: number | null
  difference: number | null
  note: string | null
  openedByName: string
  openedAt: string
  closedByName: string | null
  closedAt: string | null
}

/** Cuántas unidades de un producto contó en el carrito quien cierra la caja. */
export interface CountedProduct {
  productId: string
  units: number
}

/** Un producto de una venta directa. El precio lo pone el catálogo. */
export interface SaleLine {
  productId: string
  quantity: number
}

/** Un turno de hoy. Sin `cashSessionId`, su caja no se ha abierto. */
export interface CartTurn {
  scheduleId: string
  slotName: string
  startTime: string
  endTime: string
  cartId: string
  cartName: string
  locationName: string
  cashSessionId: string | null
  cashClosedAt: string | null
}

/** Un producto vendido sin pedido. Con `voidedAt`, la venta se anuló. */
export interface DirectSaleRow {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  lineTotal: number
  createdAt: string
  voidedAt: string | null
  voidNote: string | null
}

/** Un producto que se puede vender sin pedido en un carrito. */
export interface SellableProduct {
  productId: string
  productName: string
  imageUrl: string | null
  price: number
  stock: number
}

/**
 * Un producto que no cuadró al cerrar una caja. Con `difference` negativa falta: se vendió sin registrar, se dañó o se contó mal;
 * `differenceAmount` es cuánto dinero representa. `stockNow` es lo disponible hoy: si hay que corregirlo, con un movimiento
 * `ADJUSTMENT` o `SHRINKAGE`.
 */
export interface StockDifference {
  cashSessionId: string
  businessDate: string
  cartId: string
  cartName: string
  locationName: string
  slotName: string
  productId: string
  productName: string
  expectedUnits: number
  countedUnits: number
  difference: number
  differenceAmount: number
  stockNow: number
  countedByName: string
  countedAt: string
}

/** Un producto que hay que contar para cerrar una caja. No trae cuántas unidades se esperan. */
export interface ProductToCountRow {
  productId: string
  productName: string
  imageUrl: string | null
}
