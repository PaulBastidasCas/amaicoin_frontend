import type { AvatarRarity, ProductType } from '@/api/types'

/** La dirección para poner en `imageUrl`. */
export interface UploadedImage {
  url: string
}

/**
 * Lo que escribe el administrador de un producto. Las combinaciones válidas las comprueba la base. `version` es la que se leyó
 * antes de editar; al crear, no se usa.
 */
export interface ProductData {
  name: string
  description?: string | null
  imageUrl?: string | null
  price?: number | null
  coinPrice?: number | null
  unitCost?: number | null
  pointsReward?: number | null
  type: ProductType
  digitalAmount?: number | null
  gameCode?: string | null
  avatarSlot?: string | null
  avatarAssetKey?: string | null
  rarity?: AvatarRarity | null
  maxSupply?: number | null
  exclusive?: boolean | null
  special?: boolean | null
  requiresPromotion?: boolean | null
  membersOnly?: boolean | null
  passOnly?: boolean | null
  active?: boolean | null
  version?: number | null
}

/** Un producto como lo ve el administrador, con su costo. */
export interface ProductSummary {
  id: string
  name: string
  description: string | null
  imageUrl: string | null
  price: number
  coinPrice: number | null
  unitCost: number | null
  pointsReward: number
  type: ProductType
  digitalAmount: number | null
  gameCode: string | null
  avatarSlot: string | null
  avatarAssetKey: string | null
  rarity: AvatarRarity | null
  maxSupply: number | null
  exclusive: boolean
  special: boolean
  requiresPromotion: boolean
  membersOnly: boolean
  passOnly: boolean
  active: boolean
  version: number
  updatedAt: string
}

export interface Minimum {
  minStock: number
}

export interface Stock {
  stock: number
}

/** Un movimiento del libro de inventario. Los de pedidos y ventas los genera la base. */
export interface MovementSummary {
  id: number
  productId: string
  delta: number
  reason: InventoryReason
  orderId: string | null
  directSaleId: string | null
  note: string | null
  createdBy: string | null
  createdAt: string
}

/**
 * Un movimiento de stock. `delta` suma en una reposición (RESTOCK), resta en una merma (SHRINKAGE) y va en cualquier sentido en
 * un ajuste (ADJUSTMENT). Repetir `requestKey` no lo aplica dos veces.
 */
export interface StockChange {
  cartId: string
  productId: string
  delta: number
  reason: InventoryReason
  note: string
  requestKey: string
}

/** Motivo de un movimiento de stock. */
export type InventoryReason =
  | 'RESTOCK'
  | 'ORDER_RESERVED'
  | 'ORDER_RELEASED'
  | 'ADJUSTMENT'
  | 'SHRINKAGE'
  | 'DIRECT_SALE'
  | 'DIRECT_SALE_VOID'

export interface InventoryStatusRow {
  cartId: string
  cartName: string
  productId: string
  productName: string
  stock: number
  minStock: number
  needsRestock: boolean
  updatedAt: string
}

/**
 * Lo que escribe el administrador de una promoción. `membersOnly`: solo para quien tiene el Pase`version`: la que tenía al
 * abrirla; si otro la cambió mientras tanto, responde 409
 */
export interface PromotionData {
  code: string
  name: string
  description?: string | null
  imageUrl?: string | null
  startsAt: string
  endsAt: string
  membersOnly: boolean
  active: boolean
  version?: number | null
}

/** El precio en TiendaCoin de un producto en una promoción y sus cupos. Sin cupo, no hay límite. */
export interface PromotionPrice {
  coinPrice: number
  maxUnitsPerUser?: number | null
  maxUnitsTotal?: number | null
}

/** Una promoción como la ve el administrador, vigente o no. */
export interface PromotionSummary {
  id: string
  code: string
  name: string
  description: string | null
  imageUrl: string | null
  startsAt: string
  endsAt: string
  membersOnly: boolean
  active: boolean
  version: number
}

/** Un producto de una promoción. `unitsSold` cuenta lo pedido y no anulado. */
export interface PromotionItem {
  productId: string
  productName: string
  listPrice: number
  coinPrice: number
  maxUnitsPerUser: number | null
  maxUnitsTotal: number | null
  unitsSold: number
}
