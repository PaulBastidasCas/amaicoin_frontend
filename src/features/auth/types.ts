/** Para qué sirve un enlace enviado por correo. */
export type AuthTokenPurpose = 'EMAIL_VERIFY' | 'ACCOUNT_UNLOCK' | 'PASSWORD_RESET' | 'PIN_RESET'

/** Qué enlace se necesita y a qué correo. */
export interface LinkRequest {
  email: string
  purpose: AuthTokenPurpose
}

/** El token del enlace y la contraseña que eligió quien lo abrió. */
export interface NewPasswordRequest {
  token: string
  password: string
}

export interface RegisterRequest {
  email: string
  fullName: string
}

/** El token que venía en el enlace. */
export interface TokenRequest {
  token: string
}

/** El token del enlace del correo y el PIN nuevo. */
export interface NewPinRequest {
  token: string
  pin: string
}
