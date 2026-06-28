import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useFilteredTransactions } from '@/hooks/useFilteredTransactions'
import { DEFAULT_FILTERS } from '@/types/dashboard'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-03-28',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -245.5,
    status: 'completed' as const,
    description: 'Ride',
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
    description: 'Groceries',
    paymentMethod: 'Debit Card',
    reference: 'REF-ZA-002',
  },
]

describe('useFilteredTransactions', () => {
  it('returns filtered transactions', () => {
    const { result } = renderHook(() =>
      useFilteredTransactions(transactions, {
        ...DEFAULT_FILTERS,
        category: 'Food',
      }),
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].merchant).toBe('Checkers')
  })

  it('returns empty array when transactions are undefined', () => {
    const { result } = renderHook(() =>
      useFilteredTransactions(undefined, DEFAULT_FILTERS),
    )

    expect(result.current).toEqual([])
  })
})
