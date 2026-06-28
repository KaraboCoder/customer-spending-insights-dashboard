import { useMemo } from 'react'
import type { Transaction } from '@/types/transaction'
import { dashboardMetrics } from '@/utils/dashboardMetrics'

export function useDashboard(transactions: Transaction[] | undefined) {
  return useMemo(() => {
    if (!transactions) {
      return null
    }

    return dashboardMetrics(transactions)
  }, [transactions])
}
