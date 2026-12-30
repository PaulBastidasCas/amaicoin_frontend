import type { ComponentType } from 'react'

export type Access =
  | 'public' // cualquiera, con o sin cuenta
  | 'account' // cualquiera que haya ingresado
  | 'student'
  | 'vendor' // el vendedor y el administrador
  | 'admin'

export interface Screen {
  path: string
  title: string
  access: Access
  /** Qué se hace ahí, para quien la va a construir. */
  about: string
  /** Características del SRS. */
  refs: string[]
  /** Las rutas de la API que usa. Ya están escritas en el api.ts del módulo. */
  api: string[]
  /** El grupo del menú del administrador. Sin él, no sale en ese menú. */
  group?: string
  /** La pantalla hecha, con lazy: se descarga al abrirla. Sin ella, se ve PendingScreen. */
  page?: ComponentType
}

/** Una carpeta de features/: sus pantallas, para todos los roles, y las rutas de la API que les tocan. */
export interface Module {
  id: string
  title: string
  screens: Screen[]
}
