import { api } from '@/api/client'
import type { PageQuery, PageResponse } from '@/api/types'
import type {
  Adjusted, AdjustmentResult, CoinAdjustment, CoinLiability, CoinMovement, LedgerMismatchRow, MoneyFlowRow, RedeemedCodeRow,
  Redemption, ReferralInfo, Referrer, WalletAdjustment, WalletSummary,
} from './types'

export const walletApi = {
  get: (signal?: AbortSignal) => api.get<WalletSummary>('/api/student/wallet', { signal }),
  history: (query?: PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<CoinMovement>>('/api/student/wallet/history', { query, signal }),
}

export const referralApi = {
  get: (signal?: AbortSignal) => api.get<ReferralInfo>('/api/student/referral', { signal }),
  /** El código de quien lo invitó. */
  setReferrer: (data: Referrer) => api.put<ReferralInfo>('/api/student/referral/referrer', data),
}

export const codesApi = {
  redeem: (data: Redemption) => api.post<RedeemedCodeRow>('/api/student/codes/redeem', data),
}

export const coinAdjustmentsApi = {
  /** Los movimientos de un estudiante, para revisarlos antes de corregir. */
  history: (query: { userId: string } & PageQuery, signal?: AbortSignal) =>
    api.get<PageResponse<CoinMovement>>('/api/admin/coin-adjustments', { query, signal }),
  adjust: (data: CoinAdjustment) => api.post<AdjustmentResult>('/api/admin/coin-adjustments', data),
}

export const walletAdjustmentsApi = {
  adjust: (data: WalletAdjustment) => api.post<Adjusted>('/api/admin/wallet-adjustments', data),
}

export const moneyReportsApi = {
  /** Las fechas van como 2026-12-31, incluidas las dos. Sin ellas, son los últimos 30 días. */
  flow: (query?: { from?: string; to?: string }, signal?: AbortSignal) =>
    api.get<MoneyFlowRow[]>('/api/admin/reports/money/flow', { query, signal }),
  liability: (signal?: AbortSignal) => api.get<CoinLiability>('/api/admin/reports/money/liability', { signal }),
  mismatches: (signal?: AbortSignal) => api.get<LedgerMismatchRow[]>('/api/admin/reports/money/mismatches', { signal }),
}
