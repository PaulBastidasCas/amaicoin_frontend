/**
 * Al desactivar un carrito, la base anula lo que ya no podrá entregar. `version`: la que tenía al abrirlo; si otro lo cambió
 * mientras tanto, responde 409
 */
export interface CartData {
  name: string
  active: boolean
  version?: number | null
}

export interface CartDetail {
  id: string
  name: string
  active: boolean
  version: number
}

/**
 * Una escuela como la edita el administrador. Al desactivarla, la base anula lo que ya no se podrá entregar. `version`: la que
 * tenía al abrirla; si otro la cambió mientras tanto, responde 409
 */
export interface LocationData {
  name: string
  address?: string | null
  active: boolean
  version?: number | null
}

export interface LocationDetail {
  id: string
  name: string
  address: string | null
  active: boolean
  version: number
}

/** `dayOfWeek`: de 1 (lunes) a 7 (domingo)`version`: la que tenía al abrirla; si otro la cambió mientras tanto, responde 409 */
export interface ScheduleData {
  cartId: string
  locationId: string
  slotName: string
  dayOfWeek: number
  startTime: string
  endTime: string
  active: boolean
  version?: number | null
}

export interface ScheduleDetail {
  id: string
  cartId: string
  locationId: string
  slotName: string
  dayOfWeek: number
  startTime: string
  endTime: string
  active: boolean
  version: number
}

/** Una escuela, un turno o, sin ninguno de los dos, todas las escuelas. */
export interface DayOff {
  serviceDay: string
  locationId?: string | null
  scheduleId?: string | null
  reason: string
}

export interface DayOffDetail {
  id: string
  serviceDay: string
  locationId: string | null
  scheduleId: string | null
  reason: string
}

/** Un vendedor asignado a un carrito. */
export interface StaffMember {
  userId: string
  fullName: string
  email: string
  assignedAt: string
}
