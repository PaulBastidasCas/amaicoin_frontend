import type { CancelReason, OrderStatus, PaymentMethod, ReceiptClaimStatus } from '@/api/types'

/** De un invitado no se guarda ningún texto, solo el número de transacción. */
export interface GuestClaim {
  qrToken: string
  reference?: string | null
}

/** Con el `qrToken` se retira el pedido: va en el cuerpo para que no quede en la dirección ni en los registros. */
export interface GuestOrderSearch {
  qrToken: string
}

/** De qué pedido es la captura, y el número de transacción que muestra DeUna. */
export interface GuestReceiptData {
  qrToken: string
  reference: string
}

/** `late`: el apartado ya había vencido. El pedido no revive, y un administrador revisa el pago para devolverlo. */
export interface SentGuestReceipt {
  late: boolean
  order: GuestOrder
}

/** El número de transacción que muestra DeUna después de transferir. */
export interface ReceiptData {
  reference: string
}

/** `late`: el apartado ya había vencido. El pedido no revive, y un administrador revisa el pago para devolverlo. */
export interface SentReceipt {
  late: boolean
  order: OrderDetail
}

/** El pedido de un invitado. Quien tenga el `qrToken` lo consulta y lo retira: la PWA debe guardarlo. */
export interface GuestOrder {
  qrToken: string
  order: GuestOrderRow
}

/**
 * Un pedido por confirmar. `requestKey` la genera la PWA una vez por intento: repetirla devuelve el mismo pedido y no cobra dos
 * veces. La de un invitado tiene 16 caracteres o más. El turno sobra solo si todo es digital y se paga con TiendaCoin o por
 * transferencia.
 */
export interface NewOrder {
  paymentMethod: PaymentMethod
  items: OrderLine[]
  requestKey: string
  scheduleId?: string | null
  serviceDate?: string | null
}

export interface Line {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  unitCoins: number | null
  lineTotal: number
  freeReward: boolean
}

/**
 * Un pedido como lo ve su dueño. `qrToken` y `pickupCode` son secretos: con cualquiera de los dos se retira. `receiptDueAt`:
 * hasta cuándo se aparta un pedido por DeUna que espera su captura; vacío si ya llegó o venció. Anulado y con `receiptSentAt`,
 * pagó y le deben devolver su dinero, salvo que su comprobante se rechazara. `receiptRetryUntil`: hasta cuándo puede cambiar su
 * captura, una sola vez. `freeCancelUntil`: en efectivo, hasta cuándo se anula sin que cuente como una falta; con TiendaCoin,
 * hasta cuándo se puede anular. La PWA lo avisa antes.
 */
export interface OrderDetail {
  id: string
  orderCode: string
  status: OrderStatus
  paymentMethod: PaymentMethod
  totalAmount: number
  totalCoins: number | null
  qrToken: string
  pickupCode: string
  createdAt: string
  serviceDate: string
  pickupUntil: string | null
  pickup: Pickup | null
  cancelReason: CancelReason | null
  refundedAt: string | null
  receiptDueAt: string | null
  receiptSentAt: string | null
  receiptRetryUntil: string | null
  freeCancelUntil: string | null
  items: Line[]
}

/** Dónde y cuándo se retira. Vacío si el pedido es solo digital. */
export interface Pickup {
  locationName: string
  cartName: string
  slotName: string
  startTime: string
  endTime: string
}

/**
 * Una línea por pedir: un producto, un producto en promoción o un premio ganado. Lleva el precio que vio el cliente, en dólares o
 * en TiendaCoin según cómo paga, para que la base rechace el pedido si ya cambió.
 */
export interface OrderLine {
  productId?: string | null
  promotionId?: string | null
  rewardId?: string | null
  quantity?: number | null
  unitPrice?: number | null
  unitCoins?: number | null
}

/**
 * Lo que ve un invitado de su pedido. `receiptDueAt`: hasta cuándo se aparta mientras envía su captura; vacío si ya la envió o
 * venció. `receiptRetryUntil`: hasta cuándo puede cambiarla, una sola vez.
 */
export interface GuestOrderRow {
  orderCode: string
  status: OrderStatus
  cancelReason: CancelReason | null
  totalAmount: number
  pickupCode: string
  serviceDate: string
  slotName: string
  startTime: string
  endTime: string
  locationName: string
  cartName: string
  pickupUntil: string | null
  refundedAt: string | null
  itemsSummary: string | null
  claimUntil: string | null
  claimStatus: ReceiptClaimStatus | null
  claimAnswer: string | null
  receiptDueAt: string | null
  receiptSent: boolean
  receiptRetryUntil: string | null
}
