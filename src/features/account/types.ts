import type { UserRole } from '@/api/types'

/** Un documento vigente y si el usuario lo aceptó. Una versión nueva se acepta otra vez. */
export interface ConsentStatus {
  code: string
  version: number
  title: string
  url: string
  acceptedAt: string | null
}

/** `password` puede faltar si ingresó con ella hace menos de 5 minutos; si hace falta, responde `AP018`. */
export interface GoogleLinkRequest {
  idToken: string
  password?: string | null
}

export interface PasswordChangeRequest {
  currentPassword: string
  newPassword: string
}

/** Los datos de la propia cuenta. `displayName` es el alias de los rankings; sin él se muestra «Nombre I.». */
export interface Profile {
  id: string
  email: string
  role: UserRole
  fullName: string
  displayName: string | null
  googleLinked: boolean
  createdAt: string
}

/** Un `displayName` vacío quita el alias; qué puede llevar lo decide `PublicName`. */
export interface ProfileData {
  fullName: string
  displayName?: string | null
}

export interface Confirmation {
  confirmedUntil: string
}

/** De 4 a 6 dígitos. */
export interface PinRequest {
  pin: string
}

/**
 * Con `confirmedUntil`, hasta esa hora se puede pagar sin volver a escribirlo, solo en esta sesión. `recentLogin`: esta sesión
 * ingresó hace poco. Ante un AP018, la PWA pide lo que falte: volver a ingresar, crear el PIN o confirmarlo.
 */
export interface PinStatus {
  hasPin: boolean
  locked: boolean
  confirmedUntil: string | null
  recentLogin: boolean
}

/** Una sesión abierta, como la ve su dueño. */
export interface SessionSummary {
  device: string | null
  ip: string | null
  startedAt: string
  lastUsedAt: string | null
  current: boolean
}
