import { api } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  CartData, CartDetail, DayOff, DayOffDetail, LocationData, LocationDetail, ScheduleData, ScheduleDetail, StaffMember,
} from './types'

export const locationsApi = {
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<LocationDetail>>('/api/admin/locations', { query, signal }),
  create: (data: LocationData) => api.post<LocationDetail>('/api/admin/locations', data),
  update: (id: string, data: LocationData) => api.put<LocationDetail>(`/api/admin/locations/${id}`, data),
}

export const cartsApi = {
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<CartDetail>>('/api/admin/carts', { query, signal }),
  create: (data: CartData) => api.post<CartDetail>('/api/admin/carts', data),
  update: (id: string, data: CartData) => api.put<CartDetail>(`/api/admin/carts/${id}`, data),
  staff: (id: string, signal?: AbortSignal) => api.get<StaffMember[]>(`/api/admin/carts/${id}/staff`, { signal }),
  assign: (id: string, userId: string) => api.put(`/api/admin/carts/${id}/staff/${userId}`),
  unassign: (id: string, userId: string) => api.delete(`/api/admin/carts/${id}/staff/${userId}`),
}

export const schedulesApi = {
  list: (query: { locationId: string }, signal?: AbortSignal) => api.get<ScheduleDetail[]>('/api/admin/schedules', { query, signal }),
  create: (data: ScheduleData) => api.post<ScheduleDetail>('/api/admin/schedules', data),
  update: (id: string, data: ScheduleData) => api.put<ScheduleDetail>(`/api/admin/schedules/${id}`, data),
}

export const daysOffApi = {
  list: (query?: PageQuery, signal?: AbortSignal) => api.get<PageResponse<DayOffDetail>>('/api/admin/days-off', { query, signal }),
  create: (data: DayOff) => api.post<DayOffDetail>('/api/admin/days-off', data),
  delete: (id: string) => api.delete(`/api/admin/days-off/${id}`),
}
