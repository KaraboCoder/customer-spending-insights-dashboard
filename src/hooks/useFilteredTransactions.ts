import { useMemo } from 'react'
import type { TransactionFilters } from '@/types/dashboard'
import type { Transaction } from '@/types/transaction'
import { filterTransactions } from '@/utils/filterTransactions'

export function useFilteredTransactions(
  transactions: Transaction[] | undefined,
  filters: TransactionFilters,
) {
  return useMemo(() => {
    if (!transactions) {
      return []
    }

    return filterTransactions(transactions, filters)
  }, [transactions, filters])
}
