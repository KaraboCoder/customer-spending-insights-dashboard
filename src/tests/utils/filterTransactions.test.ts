import { describe, expect, it } from 'vitest'
import { filterTransactions } from '@/utils/filterTransactions'
import { DEFAULT_FILTERS } from '@/types/dashboard'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-03-28',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -24.5,
    status: 'completed' as const,
    description: 'Ride',
    paymentMethod: 'Credit Card',
    reference: 'REF-001',
  },
  {
    id: 'txn-002',
    date: '2026-03-20',
    merchant: 'Whole Foods',
    category: 'Food' as const,
    amount: -86.42,
    status: 'completed' as const,
    description: 'Groceries',
    paymentMethod: 'Debit Card',
    reference: 'REF-002',
  },
]

describe('filterTransactions', () => {
  it('filters by category', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      category: 'Food',
    })

    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('Whole Foods')
  })

  it('filters by merchant search', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      merchantSearch: 'uber',
    })

    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('Uber')
  })

  it('filters by date range', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      startDate: '2026-03-25',
      endDate: '2026-03-30',
    })

    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('txn-001')
  })
})
