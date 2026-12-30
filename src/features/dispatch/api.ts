import { api } from '@/api/client'
import type { OrderTicketRow, PageQuery, PageResponse } from '@/api/types'
import type {
  Cancellation, Dispatch, OrderAudit, PickupExtension, Search, StatusChange, UnclaimedOrder, VendorOrder,
} from './types'

export const vendorOrdersApi = {
  pending: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<VendorOrder>>('/api/vendor/orders', { query, signal }),
  /** Es un POST para que el código no quede escrito en la dirección ni en los registros. */
  search: (data: Search) => api.post<VendorOrder[]>('/api/vendor/orders/search', data),
  dispatch: (id: string, data: Dispatch) => api.post<OrderTicketRow>(`/api/vendor/orders/${id}/dispatch`, data),
}

export const unclaimedApi = {
  list: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<UnclaimedOrder>>('/api/admin/unclaimed-orders', { query, signal }),
  extend: (orderId: string, data: PickupExtension) => api.post<OrderTicketRow>(`/api/admin/unclaimed-orders/${orderId}/extend`, data),
}

export const orderAuditApi = {
  /** `customerId`: solo los de ese estudiante */
  list: (query?: { customerId?: string; from?: string; to?: string } & PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<OrderAudit>>('/api/admin/reports/sales/orders', { query, signal }),
  /** Por el código que dicta el cliente, como ORD-57. */
  byCode: (code: string, signal?: AbortSignal) =>
    api.get<OrderAudit>(`/api/admin/reports/sales/orders/by-code/${encodeURIComponent(code)}`, { signal }),
  history: (id: string, signal?: AbortSignal) => api.get<StatusChange[]>(`/api/admin/reports/sales/orders/${id}/history`, { signal }),
  cancel: (id: string, data: Cancellation) => api.post<OrderTicketRow>(`/api/admin/orders/${id}/cancel`, data),
}
