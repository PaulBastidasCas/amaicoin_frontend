import { api, multipart } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  GuestClaim, GuestOrder, GuestOrderSearch, GuestReceiptData, NewOrder, OrderDetail, OrderLine, ReceiptData,
  SentGuestReceipt, SentReceipt,
} from './types'

export const ordersApi = {
  /** Con DeUna queda apartado: la PWA muestra a dónde transferir solo después de esta respuesta. */
  create: (data: NewOrder) => api.post<OrderDetail>('/api/student/orders', data),
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<OrderDetail>>('/api/student/orders', { query, signal }),
  get: (id: string, signal?: AbortSignal) => api.get<OrderDetail>(`/api/student/orders/${id}`, { signal }),
  /** La captura de un pedido por DeUna: la parte «data» lleva el número en JSON, y «receipt», la imagen. Se puede repetir. */
  sendReceipt: (id: string, data: ReceiptData, receipt: Blob) =>
    api.post<SentReceipt>(`/api/student/orders/${id}/receipt`, multipart(data, 'receipt', receipt)),
  addItem: (id: string, data: OrderLine) => api.post<OrderDetail>(`/api/student/orders/${id}/items`, data),
  removeItem: (id: string, itemId: string) => api.delete<OrderDetail>(`/api/student/orders/${id}/items/${itemId}`),
  cancel: (id: string) => api.post<OrderDetail>(`/api/student/orders/${id}/cancel`),
}

export const guestOrdersApi = {
  /** Queda apartado: la PWA guarda el `qrToken` y solo entonces muestra a dónde transferir. */
  create: (data: NewOrder) => api.post<GuestOrder>('/api/guest/orders', data),
  /** La parte «data» lleva el QR y el número en JSON, y «receipt», la imagen. Se puede repetir. */
  sendReceipt: (data: GuestReceiptData, receipt: Blob) =>
    api.post<SentGuestReceipt>('/api/guest/orders/receipt', multipart(data, 'receipt', receipt)),
  search: (data: GuestOrderSearch) => api.post<GuestOrder>('/api/guest/orders/search', data),
  claim: (data: GuestClaim) => api.post('/api/guest/orders/claims', data),
}
