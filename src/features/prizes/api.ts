import { api } from '@/api/client'
import type { PageQuery, PageResponse, PhysicalReward } from '@/api/types'
import type {
  CodeBatch, CodeChange, CodeDetail, NewCodes, PastSpin, PrizeData, PrizeDetail, PrizeOdds, RewardExtension, RewardGrant,
  RewardGranted, Spin, SpinRow,
} from './types'

export const rouletteApi = {
  odds: (signal?: AbortSignal) => api.get<PrizeOdds[]>('/api/student/roulette/odds', { signal }),
  spin: (data: Spin) => api.post<SpinRow>('/api/student/roulette/spin', data),
  history: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<PastSpin>>('/api/student/roulette/spins', { query, signal }),
}

export const roulettePrizesApi = {
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<PrizeDetail>>('/api/admin/roulette-prizes', { query, signal }),
  create: (data: PrizeData) => api.post<PrizeDetail>('/api/admin/roulette-prizes', data),
  update: (id: string, data: PrizeData) => api.put<PrizeDetail>(`/api/admin/roulette-prizes/${id}`, data),
}

export const codesApi = {
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<CodeDetail>>('/api/admin/codes', { query, signal }),
  generate: (data: CodeBatch) => api.post<NewCodes>('/api/admin/codes', data),
  update: (id: string, data: CodeChange) => api.put<CodeDetail>(`/api/admin/codes/${id}`, data),
}

export const rewardsAdminApi = {
  list: (query: { userId: string }, signal?: AbortSignal) => api.get<PhysicalReward[]>('/api/admin/rewards', { query, signal }),
  grant: (data: RewardGrant) => api.post<RewardGranted>('/api/admin/rewards', data),
  extend: (id: string, data: RewardExtension) => api.post(`/api/admin/rewards/${id}/extend`, data),
}
