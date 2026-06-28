import { describe, expect, it } from 'vitest'
import { filterTransactions } from '@/utils/filterTransactions'
import { DEFAULT_FILTERS } from '@/types/dashboard'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-03-28',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -245.5,
    status: 'completed' as const,
    description: 'Ride to Sandton',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-001',
  },
  {
    id: 'txn-002',
    date: '2026-03-20',
    merchant: 'Checkers',
    category: 'Food' as const,
    amount: -862.42,
    status: 'completed' as const,
    description: 'Weekly groceries',
    paymentMethod: 'Debit Card',
    reference: 'REF-ZA-002',
  },
  {
    id: 'txn-003',
    date: '2026-03-20',
    merchant: 'Standard Bank Payroll',
    category: 'Income' as const,
    amount: 52000,
    status: 'completed' as const,
    description: 'Monthly salary',
    paymentMethod: 'Direct Deposit',
    reference: 'REF-ZA-003',
  },
]

describe('filterTransactions', () => {
  it('filters by category', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      category: 'Food',
    })

    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('Checkers')
  })

  it('filters by merchant search', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      merchantSearch: 'uber',
    })

    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('Uber')
  })

  it('filters by global search on reference', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      globalSearch: 'REF-ZA-002',
    })

    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('Checkers')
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

  it('filters by transaction type', () => {
    const result = filterTransactions(transactions, {
      ...DEFAULT_FILTERS,
      transactionType: 'income',
    })

    expect(result).toHaveLength(1)
    expect(result[0].category).toBe('Income')
  })
})
