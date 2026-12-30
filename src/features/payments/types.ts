import type { CancelReason, OrderStatus, ReceiptClaimStatus, RefundMethod } from '@/api/types'

/** Varios a la vez, todos con la misma respuesta en `fake`. */
export interface BatchRejection {
  orderIds: string[]
  fake: boolean
}

/** `fake`: si cuenta como comprobante falso. Hay que decirlo siempre, porque puede suspender al estudiante. */
export interface Rejection {
  fake: boolean
}

/**
 * El número de transacción que muestra DeUna. Si no es el que escribió el cliente, o lo escribió otro, responde AP021: con
 * `confirmed` en verdadero se valida igual.
 */
export interface Validation {
  reference: string
  confirmed?: boolean | null
}

/** `reference`: el número de su propio pago. Sin él, el dinero era de otro y el pedido vuelve a la cola. */
export interface ValidationFix {
  note: string
  reference?: string | null
}

/** Los dos datos son opcionales: ayudan a encontrar el pago. */
export interface Claim {
  reference?: string | null
  message?: string | null
}

/** Si el dinero llegó, hace falta su número de transacción. */
export interface Resolution {
  outcome: ReceiptClaimStatus
  answer: string
  reference?: string | null
}

/** Un reclamo como lo ve el administrador: lo que dice el cliente, quién rechazó el comprobante y qué se respondió. */
export interface ClaimSummary {
  claimId: string
  status: ReceiptClaimStatus
  createdAt: string
  hoursWaiting: number | null
  orderId: string
  orderCode: string
  orderedAt: string
  totalAmount: number
  customerName: string
  customerEmail: string | null
  claimedReference: string | null
  message: string | null
  wasFake: boolean
  cancelReason: CancelReason | null
  rejectedAt: string | null
  rejectedByName: string | null
  rejectionNote: string | null
  fakeReceipts: number | null
  deunaSuspendedUntil: string | null
  resolvedByName: string | null
  resolvedAt: string | null
  answer: string | null
  deunaReference: string | null
  refundedAt: string | null
}

/**
 * Un comprobante por validar. `verifyBefore` es cuando el pedido vence si nadie lo revisa. `claimedReference` es el número que
 * escribió el cliente: hay que encontrarlo en DeUna. `referenceRepeated`: otro pedido dice el mismo o ya se validó con él, y uno
 * de los dos no es suyo.
 */
export interface PendingReceipt {
  orderId: string
  orderCode: string
  createdAt: string
  minutesWaiting: number
  serviceDate: string | null
  slotName: string | null
  customerName: string
  totalAmount: number
  verifyBefore: string | null
  previousFakes: number | null
  receiptSentAt: string | null
  claimedReference: string | null
  referenceRepeated: boolean | null
}

export interface RejectedReceipts {
  rejected: string[]
  skipped: SkippedReceipt[]
}

/** `code`: por qué no se rechazó, como AP001 si ya no estaba por validar. */
export interface SkippedReceipt {
  orderId: string
  code: string
}

/** Un enlace para ver una captura. Pasados esos segundos, hay que pedir otro. */
export interface ReceiptLink {
  url: string
  expiresInSeconds: number
}

/** Un comprobante rechazado, como lo ve quien pagó. Con `claimUntil` todavía puede reclamar. */
export interface RejectedReceipt {
  orderId: string
  orderCode: string
  totalAmount: number
  rejectedAt: string
  claimUntil: string | null
  claimStatus: ReceiptClaimStatus | null
  claimedAt: string | null
  answer: string | null
  resolvedAt: string | null
  refundedAt: string | null
  refundMethod: RefundMethod | null
  refundReference: string | null
}

/** `fake` se dice siempre, porque puede suspender al estudiante. */
export interface Missing {
  note: string
  fake: boolean
}

/** `method`: DEUNA o CASH. */
export interface Refund {
  method: RefundMethod
  reference: string
}

/**
 * Un pago por DeUna sin entrega. Con `confirmed`, el dinero llegó y hay que devolverlo; si no, primero hay que revisar si llegó:
 * `claimedReference` es el número que escribió el cliente. Con `hasReceipt`, su captura se puede mirar en
 * /api/admin/payments/{id}/receipt. `receiptWasLate`: pagó, pero su captura llegó con el apartado ya vencido.
 * `referenceRepeated`: otro pedido dice ese número o ya se validó con él; antes de devolver, hay que ver de quién es.
 */
export interface PendingRefund {
  orderId: string
  orderCode: string
  status: OrderStatus
  cancelReason: CancelReason | null
  totalAmount: number
  confirmed: boolean
  deunaReference: string | null
  hasReceipt: boolean
  customerName: string
  customerEmail: string | null
  closedAt: string | null
  claimedReference: string | null
  receiptWasLate: boolean
  referenceRepeated: boolean
}

/** Las capturas por validar. `urgent`: las que llevan rato y su turno ya empezó o está por empezar. */
export interface ReceiptsWaiting {
  waiting: number
  oldestMinutes: number
  urgent: number
}
