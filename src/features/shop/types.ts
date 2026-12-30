import type { AvatarRarity, ProductType } from '@/api/types'

/** Un producto digital a la venta para el estudiante. Si `moneyAllowed` es falso, solo se paga con TiendaCoin. */
export interface DigitalCatalogRow {
  productId: string
  productName: string
  description: string | null
  imageUrl: string | null
  price: number
  coinPrice: number | null
  pointsReward: number
  productType: ProductType
  digitalAmount: number | null
  avatarSlot: string | null
  avatarAssetKey: string | null
  rarity: AvatarRarity | null
  maxSupply: number | null
  supplyLeft: number | null
  isSpecial: boolean
  membersOnly: boolean
  gameCode: string | null
  moneyAllowed: boolean
}

/** Sin ``, ese cupo no tiene límite. */
export interface OfferedProduct {
  productId: string
  name: string
  type: ProductType
  imageUrl: string | null
  listPrice: number
  coinPrice: number
  maxUnitsPerUser: number | null
  unitsLeftForUser: number | null
  unitsLeftTotal: number | null
  membersOnly: boolean
}

/** Una promoción vigente. Se paga solo con TiendaCoin. A un invitado no le trae `unitsLeftForUser`. */
export interface PromotionOffer {
  id: string
  code: string
  name: string
  description: string | null
  imageUrl: string | null
  endsAt: string
  products: OfferedProduct[]
}
