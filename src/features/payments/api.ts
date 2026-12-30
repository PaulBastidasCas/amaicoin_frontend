import { api } from '@/api/client'
import type { OrderTicketRow, PageQuery, PageResponse } from '@/api/types'
import type {
  BatchRejection, Claim, ClaimSummary, Missing, PendingReceipt, PendingRefund, ReceiptLink, ReceiptsWaiting, Refund,
  RejectedReceipt, RejectedReceipts, Rejection, Resolution, Validation, ValidationFix,
} from './types'

export const receiptsApi = {
  rejected: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<RejectedReceipt>>('/api/student/receipts', { query, signal }),
  claim: (orderId: string, data: Claim) => api.post(`/api/student/receipts/${orderId}/claim`, data),
}

export const paymentsApi = {
  pending: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<PendingReceipt>>('/api/admin/payments', { query, signal }),
  /** El panel lo consulta cada minuto para avisar en pantalla. Si nadie lo tiene abierto, llega un correo. */
  waiting: (signal?: AbortSignal) => api.get<ReceiptsWaiting>('/api/admin/payments/waiting', { signal }),
  receipt: (orderId: string, signal?: AbortSignal) => api.get<ReceiptLink>(`/api/admin/payments/${orderId}/receipt`, { signal }),
  validate: (orderId: string, data: Validation) => api.post(`/api/admin/payments/${orderId}/validate`, data),
  reject: (orderId: string, data: Rejection) => api.post(`/api/admin/payments/${orderId}/reject`, data),
  /** Dice cuáles se rechazaron y cuáles no, como uno que otra persona ya había revisado. Se puede repetir. */
  rejectAll: (data: BatchRejection) => api.post<RejectedReceipts>('/api/admin/payments/reject', data),
  /** Para cuando se validó el pedido equivocado. Pide el PIN y queda en la bitácora. */
  fixValidation: (orderId: string, data: ValidationFix) => api.post<OrderTicketRow>(`/api/admin/payments/${orderId}/fix-validation`, data),
}

export const claimsApi = {
  list: (query?: { open?: boolean } & PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<ClaimSummary>>('/api/admin/receipt-claims', { query, signal }),
  resolve: (claimId: string, data: Resolution) => api.post(`/api/admin/receipt-claims/${claimId}/resolve`, data),
}

export const refundsApi = {
  pending: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<PendingRefund>>('/api/admin/refunds', { query, signal }),
  register: (orderId: string, data: Refund) => api.post<OrderTicketRow>(`/api/admin/refunds/${orderId}`, data),
  markMissing: (orderId: string, data: Missing) => api.post<OrderTicketRow>(`/api/admin/refunds/${orderId}/missing`, data),
}
