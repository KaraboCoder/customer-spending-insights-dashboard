import type { TransactionFilters } from '@/types/dashboard'
import type { Transaction } from '@/types/transaction'

function matchesGlobalSearch(transaction: Transaction, query: string): boolean {
  const normalised = query.trim().toLowerCase()
  if (!normalised) return true

  const fields = [
    transaction.merchant,
    transaction.category,
    transaction.reference,
    transaction.description,
  ]

  return fields.some((field) => field.toLowerCase().includes(normalised))
}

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

    if (!matchesGlobalSearch(transaction, filters.globalSearch)) {
      return false
    }

    if (filters.startDate && transaction.date < filters.startDate) {
      return false
    }

    if (filters.endDate && transaction.date > filters.endDate) {
      return false
    }

    if (filters.transactionType === 'income' && transaction.amount <= 0) {
      return false
    }

    if (filters.transactionType === 'expense' && transaction.amount >= 0) {
      return false
    }

    return true
  })
}
