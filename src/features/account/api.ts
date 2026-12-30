import { api } from '@/api/client'
import type { PublishedDocument } from '@/api/types'
import type {
  Confirmation, ConsentStatus, GoogleLinkRequest, PasswordChangeRequest, PinRequest, PinStatus, Profile, ProfileData,
  SessionSummary,
} from './types'

export const profileApi = {
  get: (signal?: AbortSignal) => api.get<Profile>('/api/account/profile', { signal }),
  update: (data: ProfileData) => api.put<Profile>('/api/account/profile', data),
  changePassword: (data: PasswordChangeRequest) => api.put('/api/account/password', data),
  /** Une su cuenta de Google, que debe tener el mismo correo. */
  linkGoogle: (data: GoogleLinkRequest) => api.put<Profile>('/api/account/google', data),
}

export const documentsApi = {
  /** Sin sesión, porque se leen antes de registrarse. */
  current: (signal?: AbortSignal) => api.get<PublishedDocument[]>('/api/public/documents', { signal }),
  consents: (signal?: AbortSignal) => api.get<ConsentStatus[]>('/api/student/consents', { signal }),
  accept: (code: string) => api.put(`/api/student/consents/${encodeURIComponent(code)}`),
}

export const pinApi = {
  status: (signal?: AbortSignal) => api.get<PinStatus>('/api/account/pin', { signal }),
  /** Crear el primero o cambiarlo. El de un administrador lleva 6 dígitos y también se exige en los cambios delicados. */
  set: (data: PinRequest) => api.put('/api/account/pin', data),
  confirm: (data: PinRequest) => api.post<Confirmation>('/api/account/pin/confirm', data),
  /** «Olvidé mi PIN». El de un administrador lo quita otro, en /api/admin/users/{id}/pin. */
  requestReset: () => api.post('/api/account/pin/reset-link'),
}

export const sessionsApi = {
  list: (signal?: AbortSignal) => api.get<SessionSummary[]>('/api/account/sessions', { signal }),
  closeAll: () => api.delete('/api/account/sessions'),
}
