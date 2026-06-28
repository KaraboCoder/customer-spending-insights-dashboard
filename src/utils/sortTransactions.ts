import type { Transaction } from '@/types/transaction'

export type SortField = 'date' | 'amount' | 'merchant'
export type SortDirection = 'asc' | 'desc'

export function sortTransactions(
  transactions: Transaction[],
  field: SortField,
  direction: SortDirection,
): Transaction[] {
  const sorted = [...transactions].sort((left, right) => {
    if (field === 'date') {
      return left.date.localeCompare(right.date)
    }

    if (field === 'amount') {
      return left.amount - right.amount
    }

    return left.merchant.localeCompare(right.merchant)
  })

  return direction === 'asc' ? sorted : sorted.reverse()
}
