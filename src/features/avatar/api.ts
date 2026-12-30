import { api } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  AvatarLayer, CharacterChange, CharacterChangeRow, CharacterOption, ContestEntry, ContestStatus, SlotData, SlotDetail, Vote,
  WardrobeItem,
} from './types'

export const avatarApi = {
  layers: (signal?: AbortSignal) => api.get<AvatarLayer[]>('/api/student/avatar', { signal }),
  wardrobe: (signal?: AbortSignal) => api.get<WardrobeItem[]>('/api/student/avatar/wardrobe', { signal }),
  /** Ponerse una prenda. Igual que al quitarla, responde cómo quedó el avatar. */
  equip: (productId: string) => api.put<AvatarLayer[]>(`/api/student/avatar/items/${productId}`),
  unequip: (productId: string) => api.delete<AvatarLayer[]>(`/api/student/avatar/items/${productId}`),
}

export const charactersApi = {
  list: (signal?: AbortSignal) => api.get<CharacterOption[]>('/api/student/character', { signal }),
  change: (data: CharacterChange) => api.put<CharacterChangeRow>('/api/student/character', data),
}

export const contestApi = {
  current: (signal?: AbortSignal) => api.get<ContestStatus>('/api/student/avatar-contest', { signal }),
  candidates: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<ContestEntry>>('/api/student/avatar-contest/candidates', { query, signal }),
  vote: (data: Vote) => api.post('/api/student/avatar-contest/votes', data),
}

export const avatarSlotsApi = {
  list: (signal?: AbortSignal) => api.get<SlotDetail[]>('/api/admin/avatar-slots', { signal }),
  create: (data: SlotData) => api.post<SlotDetail>('/api/admin/avatar-slots', data),
  update: (code: string, data: SlotData) => api.put<SlotDetail>(`/api/admin/avatar-slots/${encodeURIComponent(code)}`, data),
}
