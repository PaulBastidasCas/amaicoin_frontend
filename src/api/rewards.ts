import { api } from './client'
import type { PhysicalReward } from './types'

/** Los premios físicos por retirar: se usan en el carrito y se ven en la billetera. */
export const rewardsApi = {
  list: (signal?: AbortSignal) => api.get<PhysicalReward[]>('/api/student/rewards', { signal }),
}
