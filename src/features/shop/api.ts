import { api } from '@/api/client'
import type { CatalogProduct, LocationSummary, UpcomingTurn } from '@/api/types'
import type { DigitalCatalogRow, PromotionOffer } from './types'

export const locationsApi = {
  list: (signal?: AbortSignal) => api.get<LocationSummary[]>('/api/public/locations', { signal }),
  turns: (id: string, signal?: AbortSignal) => api.get<UpcomingTurn[]>(`/api/public/locations/${id}/turns`, { signal }),
}

export const catalogApi = {
  forGuest: (query: { locationId: string; at?: string }, signal?: AbortSignal) =>
    api.get<CatalogProduct[]>('/api/public/catalog', { query, signal }),
  /** Incluye además lo que es solo para quien tiene el Pase, y cuántas unidades puede llevar quien llama. */
  forStudent: (query: { locationId: string; at?: string }, signal?: AbortSignal) =>
    api.get<CatalogProduct[]>('/api/student/catalog', { query, signal }),
  /** De lo digital, solo los productos especiales: el invitado los ve, y para comprarlos crea una cuenta (AP022). */
  digitalForGuest: (signal?: AbortSignal) => api.get<DigitalCatalogRow[]>('/api/public/digital-catalog', { signal }),
  digitalForStudent: (signal?: AbortSignal) => api.get<DigitalCatalogRow[]>('/api/student/digital-catalog', { signal }),
}

export const promotionsApi = {
  /** Las que ve un invitado: todas menos las del Pase. Para comprarlas crea una cuenta (AP022). */
  forGuest: (signal?: AbortSignal) => api.get<PromotionOffer[]>('/api/public/promotions', { signal }),
  /** Incluye las del Pase, si lo tiene, y los cupos que le quedan. */
  forStudent: (signal?: AbortSignal) => api.get<PromotionOffer[]>('/api/student/promotions', { signal }),
}
