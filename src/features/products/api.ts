import { api, filePart } from '@/api/client'
import type { PageQuery, PageResponse, ProductType } from '@/api/types'
import type {
  InventoryStatusRow, Minimum, MovementSummary, ProductData, ProductSummary, PromotionData, PromotionItem, PromotionPrice,
  PromotionSummary, Stock, StockChange, UploadedImage,
} from './types'

export const inventoryApi = {
  status: (query: { cartId: string }, signal?: AbortSignal) => api.get<InventoryStatusRow[]>('/api/admin/inventory', { query, signal }),
  alerts: (signal?: AbortSignal) => api.get<InventoryStatusRow[]>('/api/admin/inventory/alerts', { signal }),
  movements: (query: { cartId: string; productId?: string } & PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<MovementSummary>>('/api/admin/inventory/movements', { query, signal }),
  adjust: (data: StockChange) => api.post<Stock>('/api/admin/inventory/movements', data),
  setMinimum: (cartId: string, productId: string, data: Minimum) => api.put(`/api/admin/inventory/${cartId}/${productId}/minimum`, data),
}

export const productsApi = {
  list: (query?: { type?: ProductType } & PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<ProductSummary>>('/api/admin/products', { query, signal }),
  get: (id: string, signal?: AbortSignal) => api.get<ProductSummary>(`/api/admin/products/${id}`, { signal }),
  create: (data: ProductData) => api.post<ProductSummary>('/api/admin/products', data),
  /** Reemplaza todos los datos, así que hay que enviar también los que no cambian y la `version` leída. */
  update: (id: string, data: ProductData) => api.put<ProductSummary>(`/api/admin/products/${id}`, data),
  uploadImage: (image: Blob) => api.post<UploadedImage>('/api/admin/products/images', filePart('image', image)),
}

export const promotionsApi = {
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<PromotionSummary>>('/api/admin/promotions', { query, signal }),
  create: (data: PromotionData) => api.post<PromotionSummary>('/api/admin/promotions', data),
  update: (id: string, data: PromotionData) => api.put<PromotionSummary>(`/api/admin/promotions/${id}`, data),
  products: (id: string, signal?: AbortSignal) => api.get<PromotionItem[]>(`/api/admin/promotions/${id}/products`, { signal }),
  setProduct: (id: string, productId: string, data: PromotionPrice) => api.put(`/api/admin/promotions/${id}/products/${productId}`, data),
}
