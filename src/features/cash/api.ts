import { api } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  CartTurn, CashSessionSummary, Closing, DirectSaleRow, NewSale, Opening, ProductToCountRow, SellableProduct,
  StockDifference, Voiding,
} from './types'

/** El vendedor ve las cajas de sus carritos; el administrador, todas. */
type CashArea = 'vendor' | 'admin'

export const cashSessionsApi = {
  /** Los turnos de hoy, para saber qué caja abrir. */
  turns: (area: CashArea, signal?: AbortSignal) => api.get<CartTurn[]>(`/api/${area}/cash-sessions/turns`, { signal }),
  list: (area: CashArea, query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<CashSessionSummary>>(`/api/${area}/cash-sessions`, { query, signal }),
  open: (area: CashArea, data: Opening) => api.post<CashSessionSummary>(`/api/${area}/cash-sessions`, data),
  get: (area: CashArea, id: string, signal?: AbortSignal) => api.get<CashSessionSummary>(`/api/${area}/cash-sessions/${id}`, { signal }),
  /** Lo que hay que contar para cerrarla. No dice cuántas unidades se esperan: así se cuentan de verdad. */
  productsToCount: (area: CashArea, id: string, signal?: AbortSignal) =>
    api.get<ProductToCountRow[]>(`/api/${area}/cash-sessions/${id}/products-to-count`, { signal }),
  close: (area: CashArea, id: string, data: Closing) => api.post<CashSessionSummary>(`/api/${area}/cash-sessions/${id}/close`, data),
}

export const directSalesApi = {
  list: (query: { cashSessionId: string }, signal?: AbortSignal) =>
    api.get<DirectSaleRow[]>('/api/vendor/direct-sales', { query, signal }),
  products: (query: { cashSessionId: string }, signal?: AbortSignal) =>
    api.get<SellableProduct[]>('/api/vendor/direct-sales/products', { query, signal }),
  register: (data: NewSale) => api.post<DirectSaleRow[]>('/api/vendor/direct-sales', data),
  void: (id: string, data: Voiding) => api.post(`/api/vendor/direct-sales/${id}/void`, data),
}

export const stockDifferencesApi = {
  /** Los productos que faltaron o sobraron al cerrar cada caja, con quién los contó. */
  list: (query?: { from?: string; to?: string } & PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<StockDifference>>('/api/admin/reports/sales/stock-differences', { query, signal }),
}
