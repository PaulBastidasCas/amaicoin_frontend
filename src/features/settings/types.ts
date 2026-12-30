/** La base reconoce estos tres códigos: otro no serviría para nada. */
export interface NewDocument {
  code: string
  title: string
  url: string
}

export interface NewVersion {
  code: string
  version: number
}

/** Los dos van como texto, igual que en la lista. `previousValue` es el que se leyó antes de editar. */
export interface SettingChange {
  value: string
  previousValue: string
}

/**
 * Un parámetro del negocio. `type` es INT, NUMERIC, BOOL, TEXT o UUID; los números van de `min` a `max`. `sensitive`: mueve
 * dinero o seguridad, y cambiarlo exige un ingreso reciente y el PIN. `locked`: no se cambia desde la aplicación.
 */
export interface SettingInfo {
  key: string
  value: string
  type: string
  min: number | null
  max: number | null
  sensitive: boolean
  locked: boolean
  description: string | null
  updatedAt: string
}
