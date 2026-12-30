import type { AvatarRarity, RewardSource } from '@/api/types'

/** `priceTc`: el precio que vio en la lista. Si ya es otro, responde `AP007` y no cobra. */
export interface CharacterChange {
  productId: string
  priceTc: number
}

/** Un personaje que el estudiante ya puede usar. `priceTc` es lo que le cuesta ponérselo hoy: 0 si es gratis. */
export interface CharacterOption {
  productId: string
  name: string
  description: string | null
  imageUrl: string | null
  assetKey: string
  current: boolean
  priceTc: number
}

export interface Vote {
  userId: string
}

/** Un avatar del concurso. `votedByMe`: si quien pregunta ya votó por él este mes. */
export interface ContestEntry {
  userId: string
  publicName: string
  votedByMe: boolean
  avatar: AvatarLayer[]
}

/** El concurso de este mes en vivo. `mine` viene solo si ya recibió algún voto. */
export interface ContestStatus {
  votesLeft: number
  top: Place[]
  mine: VotePosition | null
}

export interface Place {
  position: number
  votes: number
  me: boolean
  entry: ContestEntry
}

export interface VotePosition {
  position: number
  votes: number
}

/**
 * Un espacio del avatar. `code` no cambia después. `sortOrder` es su lugar en el dibujo: el menor va más atrás. `defaultAssetKey`
 * se dibuja cuando no hay nada puesto.
 */
export interface SlotData {
  code: string
  name: string
  maxItems: number
  defaultAssetKey?: string | null
  sortOrder: number
  active: boolean
}

/** Un espacio como lo ve el administrador, encendido o no. */
export interface SlotDetail {
  code: string
  name: string
  maxItems: number
  defaultAssetKey: string | null
  sortOrder: number
  active: boolean
}

/**
 * Un espacio del avatar con los dibujos que lleva, o el de por defecto si no lleva nada. `assets` son los nombres de los dibujos
 * en la PWA.
 */
export interface AvatarLayer {
  slot: string
  slotName: string
  maxItems: number
  sortOrder: number
  assets: string[]
}

/**
 * Una prenda del estudiante. En las ediciones limitadas, es la copia `serialNumber` de `maxSupply`. Si `wearable` es falso, el
 * administrador apagó ese espacio y por ahora no se puede usar.
 */
export interface WardrobeItem {
  productId: string
  name: string
  description: string | null
  imageUrl: string | null
  slot: string
  slotName: string
  assetKey: string
  rarity: AvatarRarity | null
  serialNumber: number | null
  maxSupply: number | null
  acquiredVia: RewardSource
  acquiredAt: string
  equipped: boolean
  wearable: boolean
}

/** Cómo quedó un cambio de personaje. `characterChanges` cuenta los que ha hecho entre personajes iniciales. */
export interface CharacterChangeRow {
  characterKey: string
  paidTc: number
  balance: number
  characterChanges: number
}
