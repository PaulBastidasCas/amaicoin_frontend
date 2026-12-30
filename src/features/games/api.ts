import { api } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  Finish, GameData, GameDetail, GameInfo, GameProfile, GameResult, GameUsage, Leaderboard, Levels, NewPause, Pause,
  PlayerToReview, PodiumRow, Reason, RunningGame, SessionToReview, Start, WonPrize,
} from './types'

export const gamesApi = {
  list: (signal?: AbortSignal) => api.get<GameInfo[]>('/api/student/games', { signal }),
  start: (code: string, data: Start) => api.post<RunningGame>(`/api/student/games/${encodeURIComponent(code)}/sessions`, data),
  /** `null`: no hay ninguna. */
  running: (signal?: AbortSignal) =>
    api.get<RunningGame | undefined>('/api/student/games/sessions/current', { signal }).then((it) => it ?? null),
  finish: (id: string, data: Finish) => api.post<GameResult>(`/api/student/games/sessions/${id}/finish`, data),
  abandon: (id: string) => api.post<GameResult>(`/api/student/games/sessions/${id}/abandon`),
}

export const gameProfileApi = {
  get: (signal?: AbortSignal) => api.get<GameProfile>('/api/student/game-profile', { signal }),
  prizes: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<WonPrize>>('/api/student/game-profile/prizes', { query, signal }),
}

export const pauseApi = {
  get: (signal?: AbortSignal) => api.get<Pause>('/api/student/pause', { signal }),
  /** No se puede acortar: la PWA debe advertirlo antes. */
  start: (data: NewPause) => api.post<Pause>('/api/student/pause', data),
}

export const rankingsApi = {
  weekly: (signal?: AbortSignal) => api.get<Leaderboard>('/api/student/rankings/weekly', { signal }),
  game: (code: string, signal?: AbortSignal) =>
    api.get<Leaderboard>(`/api/student/rankings/games/${encodeURIComponent(code)}`, { signal }),
  podiums: (query?: { game?: string }, signal?: AbortSignal) => api.get<PodiumRow[]>('/api/student/rankings/podiums', { query, signal }),
  avatarPodiums: (signal?: AbortSignal) => api.get<PodiumRow[]>('/api/student/rankings/podiums/avatar', { signal }),
}

export const gamesAdminApi = {
  list: (signal?: AbortSignal) => api.get<GameDetail[]>('/api/admin/games', { signal }),
  create: (data: GameData) => api.post<GameDetail>('/api/admin/games', data),
  update: (code: string, data: GameData) => api.put<GameDetail>(`/api/admin/games/${encodeURIComponent(code)}`, data),
  updateLevels: (code: string, data: Levels) => api.put<GameDetail>(`/api/admin/games/${encodeURIComponent(code)}/levels`, data),
  /** De los últimos días, igual que los otros dos reportes. Fuera de rango usa el valor permitido más cercano. */
  usage: (query?: { days?: number }, signal?: AbortSignal) => api.get<GameUsage[]>('/api/admin/games/reports/usage', { query, signal }),
  sessionsToReview: (query?: { days?: number }, signal?: AbortSignal) =>
    api.get<SessionToReview[]>('/api/admin/games/reports/sessions', { query, signal }),
  playersToReview: (query?: { days?: number }, signal?: AbortSignal) =>
    api.get<PlayerToReview[]>('/api/admin/games/reports/players', { query, signal }),
  voidSession: (id: string, data: Reason) => api.post(`/api/admin/games/sessions/${id}/void`, data),
  resetPlayer: (code: string, userId: string, data: Reason) =>
    api.post(`/api/admin/games/${encodeURIComponent(code)}/players/${userId}/reset`, data),
}
