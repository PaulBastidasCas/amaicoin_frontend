import { api } from '@/api/client'
import type {
  Gift, LevelReach, NewSeason, PassGranted, PassInfo, PassLevelData, Schedule, SeasonDetail, SeasonName, SeasonSummary,
} from './types'

export const passApi = {
  /** `null`: no hay temporada. */
  current: (signal?: AbortSignal) => api.get<PassInfo | undefined>('/api/student/pass', { signal }).then((it) => it ?? null),
}

export const passSeasonsApi = {
  list: (signal?: AbortSignal) => api.get<SeasonSummary[]>('/api/admin/pass-seasons', { signal }),
  get: (id: string, signal?: AbortSignal) => api.get<SeasonDetail>(`/api/admin/pass-seasons/${id}`, { signal }),
  progress: (id: string, signal?: AbortSignal) => api.get<LevelReach[]>(`/api/admin/pass-seasons/${id}/progress`, { signal }),
  create: (data: NewSeason) => api.post<SeasonDetail>('/api/admin/pass-seasons', data),
  rename: (id: string, data: SeasonName) => api.put<SeasonDetail>(`/api/admin/pass-seasons/${id}`, data),
  schedule: (id: string, data: Schedule) => api.put<SeasonDetail>(`/api/admin/pass-seasons/${id}/schedule`, data),
  updateLevel: (id: string, level: number, data: PassLevelData) =>
    api.put<SeasonDetail>(`/api/admin/pass-seasons/${id}/levels/${level}`, data),
  delete: (id: string) => api.delete(`/api/admin/pass-seasons/${id}`),
  /** Regala el Pase de la temporada en curso o, entre dos temporadas, el de la siguiente. */
  grant: (data: Gift) => api.post<PassGranted>('/api/admin/pass-seasons/gifts', data),
}
