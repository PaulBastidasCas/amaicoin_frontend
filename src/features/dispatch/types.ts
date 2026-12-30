import type { CancelReason, OrderStatus, PaymentMethod, ReceiptClaimStatus, RefundMethod } from '@/api/types'

export interface Cancellation {
  reason: CancelReason
}

export interface Dispatch {
  code?: string | null
  cartId?: string | null
}

/** El QR o el código secreto. */
export interface Search {
  code?: string | null
}

/**
 * Un pedido por entregar. `digitalOnly`: solo hay que cobrar. `carriedOver`: quedó de un turno anterior. El código secreto no
 * viene: lo muestra el cliente.
 */
export interface VendorOrder {
  orderId: string
  orderCode: string
  cartId: string
  cartName: string
  locationName: string
  serviceDate: string
  slotName: string
  startTime: string
  endTime: string
  customerName: string
  customerType: string
  paymentMethod: PaymentMethod
  paymentLabel: string
  status: OrderStatus
  totalAmount: number
  totalCoins: number | null
  amountToCollect: number
  itemsSummary: string | null
  createdAt: string
  pickupUntil: string
  carriedOver: boolean
  digitalOnly: boolean
}

/**
 * Todo lo que pasó con un pedido y quién lo hizo. Es solo para el administrador. `lateCancelledAt`: el estudiante lo anuló con el
 * turno empezado, que cuenta como una falta.
 */
export interface OrderAudit {
  orderId: string
  orderCode: string
  createdAt: string
  serviceDate: string | null
  customerType: string
  customerName: string
  cartName: string | null
  locationName: string | null
  slotName: string | null
  totalAmount: number
  paymentMethod: PaymentMethod
  storeCoinPaid: number | null
  status: OrderStatus
  itemsDetail: string | null
  pickupUntil: string | null
  hasReceipt: boolean
  deunaReference: string | null
  validatedByName: string | null
  validatedAt: string | null
  dispatchedByName: string | null
  dispatchedAt: string | null
  dispatchCartName: string | null
  cancelledByName: string | null
  cancelledAt: string | null
  cancelReason: CancelReason | null
  abandonedAt: string | null
  refundMethod: RefundMethod | null
  refundedByName: string | null
  refundedAt: string | null
  refundReference: string | null
  paymentMissingAt: string | null
  paymentMissingNote: string | null
  receiptIsFake: boolean | null
  claimStatus: ReceiptClaimStatus | null
  lateCancelledAt: string | null
  validationFixedAt: string | null
}

/** Un cambio de estado de un pedido. Sin `changedByName`, lo hizo el sistema o un invitado. */
export interface StatusChange {
  fromStatus: OrderStatus | null
  toStatus: OrderStatus
  changedByName: string | null
  changedAt: string
}

export interface PickupExtension {
  day: string
  note: string
}

/** Un pedido pagado por DeUna que nadie retiró a tiempo. */
export interface UnclaimedOrder {
  orderId: string
  orderCode: string
  customerName: string
  customerEmail: string | null
  locationName: string
  cartName: string
  serviceDate: string
  pickupUntil: string
  daysOverdue: number
  totalAmount: number
  deunaReference: string | null
  itemsSummary: string | null
}
