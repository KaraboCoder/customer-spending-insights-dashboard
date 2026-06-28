import type { TransactionFilters } from '@/types/dashboard'
import type { Transaction } from '@/types/transaction'

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters,
): Transaction[] {
  return transactions.filter((transaction) => {
    if (
      filters.category !== 'all' &&
      transaction.category !== filters.category
    ) {
      return false
    }

    if (
      filters.merchantSearch &&
      !transaction.merchant
        .toLowerCase()
        .includes(filters.merchantSearch.toLowerCase())
    ) {
      return false
    }

    if (filters.startDate && transaction.date < filters.startDate) {
      return false
    }

    if (filters.endDate && transaction.date > filters.endDate) {
      return false
    }

    return true
  })
}
