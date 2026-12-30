import { api, multipart } from '@/api/client'
import type { PageQuery, PageResponse, PublishedDocument } from '@/api/types'
import type { NewDocument, NewVersion, SettingChange, SettingInfo } from './types'

export const settingsApi = {
  list: (signal?: AbortSignal) => api.get<SettingInfo[]>('/api/admin/settings', { signal }),
  /** El cambio vale desde ese momento. Su historial está en `/api/admin/audit?table=app_settings`. */
  update: (key: string, data: SettingChange) => api.put<SettingInfo>(`/api/admin/settings/${encodeURIComponent(key)}`, data),
}

export const documentsApi = {
  history: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<PublishedDocument>>('/api/admin/documents', { query, signal }),
  /** La parte «document» lleva los datos en JSON, y «file», el archivo publicado. */
  publish: (data: NewDocument, file: Blob) => api.post<NewVersion>('/api/admin/documents', multipart(data, 'file', file)),
}
