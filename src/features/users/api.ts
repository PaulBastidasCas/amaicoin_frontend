import { api } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  Active, AuditCategory, AuditEntry, Deletion, NewFullName, NewStaff, PendingMatters, Role, SecurityAccount, StaffAccount,
  UserDetail, UserFilter, UserSummary,
} from './types'

export const staffApi = {
  list: (signal?: AbortSignal) => api.get<StaffAccount[]>('/api/admin/staff', { signal }),
  /** Si la persona ya tiene cuenta, se le cambia el rol en `/api/admin/users`. */
  create: (data: NewStaff) => api.post<UserDetail>('/api/admin/staff', data),
}

export const usersApi = {
  /** Es un POST para que los correos no queden en la dirección. */
  search: (data: UserFilter, query?: PageQuery) => api.post<PageResponse<UserSummary>>('/api/admin/users/search', data, { query }),
  get: (id: string, signal?: AbortSignal) => api.get<UserDetail>(`/api/admin/users/${id}`, { signal }),
  /** Cierra sus sesiones: el rol nuevo vale desde que vuelva a ingresar. */
  setRole: (id: string, data: Role) => api.put<UserDetail>(`/api/admin/users/${id}/role`, data),
  setActive: (id: string, data: Active) => api.put<UserDetail>(`/api/admin/users/${id}/active`, data),
  /** Corrige un nombre ofensivo o falso: abreviado, lo ven los demás estudiantes cuando no hay alias. */
  setFullName: (id: string, data: NewFullName) => api.put<UserDetail>(`/api/admin/users/${id}/full-name`, data),
  /** Le quita el alias: lo ven los demás estudiantes, y puede ser ofensivo. */
  removeAlias: (id: string) => api.delete<UserDetail>(`/api/admin/users/${id}/display-name`),
  /** Vuelve a dejarlo pedir y pagar como antes. */
  unblock: (id: string) => api.post<UserDetail>(`/api/admin/users/${id}/unblock`),
  /** Desbloquea su contraseña y su PIN, que no cambian. */
  unlockCredentials: (id: string) => api.post(`/api/admin/users/${id}/unlock-credentials`),
  /** Le quita el PIN a otro administrador que lo olvidó: a él no se le envía un enlace por correo. */
  clearPin: (id: string) => api.delete(`/api/admin/users/${id}/pin`),
  liftPause: (userId: string) => api.delete(`/api/admin/users/${userId}/pause`),
}

export const privacyApi = {
  /** Lo que tiene pendiente esa cuenta. Conviene mirarlo antes de eliminarla. */
  pending: (userId: string, signal?: AbortSignal) => api.get<PendingMatters>(`/api/admin/privacy/${userId}`, { signal }),
  anonymize: (userId: string, data: Deletion) => api.post(`/api/admin/privacy/${userId}/anonymize`, data),
}

export const auditApi = {
  /** `subject`: la cuenta afectada */
  find: (
    query?: { from?: string; to?: string; category?: AuditCategory; table?: string; actor?: string; subject?: string } & PageQuery,
    signal?: AbortSignal,
  ) =>
    api.get<PageResponse<AuditEntry>>('/api/admin/audit', { query, signal }),
  /** Las cuentas bloqueadas, con fallos recientes o con eventos de seguridad. */
  accountsAtRisk: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<SecurityAccount>>('/api/admin/security', { query, signal }),
}
