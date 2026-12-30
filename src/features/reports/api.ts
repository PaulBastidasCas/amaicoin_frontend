import { api } from '@/api/client'
import type {
  Guardrail, MonthlyIndicators, MonthlyProfit, ProductSales, RealRevenueRow, Simulation, SimulationInput,
} from './types'

export const salesReportsApi = {
  revenue: (query?: { from?: string; to?: string }, signal?: AbortSignal) =>
    api.get<RealRevenueRow[]>('/api/admin/reports/sales/revenue', { query, signal }),
  /** De los últimos días. Fuera de rango usa el valor permitido más cercano. */
  products: (query?: { days?: number }, signal?: AbortSignal) =>
    api.get<ProductSales[]>('/api/admin/reports/sales/products', { query, signal }),
}

export const profitabilityApi = {
  /** Fuera de rango, `months` usa el valor permitido más cercano. */
  monthly: (query?: { months?: number }, signal?: AbortSignal) =>
    api.get<MonthlyProfit[]>('/api/admin/profitability/monthly', { query, signal }),
  indicators: (query?: { months?: number }, signal?: AbortSignal) =>
    api.get<MonthlyIndicators[]>('/api/admin/profitability/indicators', { query, signal }),
  guardrails: (signal?: AbortSignal) => api.get<Guardrail[]>('/api/admin/profitability/guardrails', { signal }),
  /** Solo calcula: no guarda ni cambia nada. */
  simulate: (data: SimulationInput) => api.post<Simulation>('/api/admin/profitability/simulation', data),
}
