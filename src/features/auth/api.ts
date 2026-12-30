import { api } from '@/api/client'
import type { LinkRequest, NewPasswordRequest, NewPinRequest, RegisterRequest, TokenRequest } from './types'

export const authApi = {
  /** Responde 202 exista o no la cuenta, y en el mismo tiempo: si corresponde, llega un correo. */
  register: (data: RegisterRequest) => api.post('/api/auth/register', data),
  /** Responde 202 exista o no la cuenta, y en el mismo tiempo: si corresponde, llega un correo. */
  requestLink: (data: LinkRequest) => api.post('/api/auth/links', data),
  verifyEmail: (data: NewPasswordRequest) => api.post('/api/auth/verify-email', data),
  unlock: (data: TokenRequest) => api.post('/api/auth/unlock', data),
  resetPassword: (data: NewPasswordRequest) => api.post('/api/auth/reset-password', data),
  /** No pide sesión: el enlace puede abrirse en otro navegador y su token ya dice de quién es. */
  resetPin: (data: NewPinRequest) => api.post('/api/auth/reset-pin', data),
}
