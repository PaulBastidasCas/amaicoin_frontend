import type { AvatarRarity, GameDifficulty } from '@/api/types'

/** El último día también cuenta. Sin `endsOn` dura lo normal; sin `startsOn` vuelve a ser un borrador. */
export interface Schedule {
  startsOn?: string | null
  endsOn?: string | null
}

/** Qué pide una misión del Pase. */
export type PassMissionKind = 'PLAY_GAMES' | 'WIN_GAMES' | 'BUY_ORDERS' | 'BUY_PRODUCTS'

export interface Gift {
  userId: string
  note: string
}

/** Sin `name`, la base le pone «Temporada» y su número. */
export interface NewSeason {
  name?: string | null
}

/** `granted` es falso si ya lo tenía. */
export interface PassGranted {
  granted: boolean
}

export interface SeasonName {
  name: string
}

/** Si `available` es falso, su juego está apagado o su producto no se vende: esa misión no se exige. */
export interface Mission {
  id: string
  title: string
  kind: PassMissionKind
  progress: number
  target: number
  completed: boolean
  available: boolean
  gameCode: string | null
  gameLevel: GameDifficulty | null
  productId: string | null
  productName: string | null
  minOrderUsd: number | null
}

/**
 * La temporada en curso para un estudiante. `level` son los niveles que ya completó: va en el siguiente. `premium`: si tiene el
 * Pase comprado. Se compra en un pedido, con `productId`, mientras `onSale`.
 */
export interface PassInfo {
  seasonId: string
  number: number
  name: string
  startsOn: string
  endsOn: string
  daysLeft: number
  level: number
  premium: boolean
  productId: string | null
  price: number | null
  coinPrice: number | null
  onSale: boolean
  saleEndsOn: string | null
  levels: Step[]
}

/** `duplicateTc`: lo que recibió a cambio porque ya tenía esa prenda. */
export interface Reward {
  productId: string | null
  productName: string | null
  imageUrl: string | null
  assetKey: string | null
  rarity: AvatarRarity | null
  units: number | null
  storeCoin: number | null
  granted: boolean
  duplicateTc: number | null
}

/** Un nivel. Solo cuentan las misiones de aquel en que va, y basta cumplir `missionsRequired`. */
export interface Step {
  level: number
  missionsRequired: number
  completed: boolean
  missions: Mission[]
  free: Reward | null
  premium: Reward | null
}

/**
 * Un nivel completo. Se pasa cumpliendo `missionsRequired` de sus misiones, y las de juego deben bastar. Las misiones que no
 * vengan en la lista se borran, y su orden es el de la lista. `premium` es el premio de quien compró el Pase.
 */
export interface PassLevelData {
  missionsRequired: number
  missions: PassMissionData[]
  free?: PassRewardData | null
  premium?: PassRewardData | null
}

/**
 * Una misión. Sin `id` es nueva. Las de juego admiten `gameCode` y `gameLevel`, que vale para ese nivel o uno más difícil;
 * `BUY_PRODUCTS`, un `productId`, y `BUY_ORDERS` exige `minOrderUsd`.
 */
export interface PassMissionData {
  id?: string | null
  title: string
  kind: PassMissionKind
  target: number
  gameCode?: string | null
  gameLevel?: GameDifficulty | null
  productId?: string | null
  minOrderUsd?: number | null
}

/** El premio de un nivel: un producto, TiendaCoin o ambos. El premio comprado no da TiendaCoin. */
export interface PassRewardData {
  productId?: string | null
  quantity: number
  storeCoin?: number | null
}

export interface Level {
  level: number
  data: PassLevelData
}

/** Una temporada con sus niveles, tal como se editan. */
export interface SeasonDetail {
  season: SeasonSummary
  levels: Level[]
}

/** En qué momento está una temporada del Pase. */
export type SeasonStatus = 'DRAFT' | 'SCHEDULED' | 'CURRENT' | 'FINISHED'

/** Una temporada en la lista del administrador. */
export interface SeasonSummary {
  id: string
  number: number
  name: string
  startsOn: string | null
  endsOn: string | null
  status: SeasonStatus
}

/**
 * Cuántos estudiantes completaron un nivel, y cuántos de ellos con el Pase comprado. `reachedPct`: de cada 100 que empezaron la
 * temporada.
 */
export interface LevelReach {
  level: number
  missionsRequired: number
  reached: number
  reachedPremium: number
  reachedPct: number | null
}
