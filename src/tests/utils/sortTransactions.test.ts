import { describe, expect, it } from 'vitest'
import { sortTransactions } from '@/utils/sortTransactions'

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
    merchant: 'Amazon',
    category: 'Shopping' as const,
    amount: -129.99,
    status: 'pending' as const,
    description: 'Supplies',
    paymentMethod: 'Credit Card',
    reference: 'REF-002',
  },
]

describe('sortTransactions', () => {
  it('sorts by date ascending', () => {
    const result = sortTransactions(transactions, 'date', 'asc')
    expect(result[0].id).toBe('txn-002')
    expect(result[1].id).toBe('txn-001')
  })

  it('sorts by amount descending', () => {
    const result = sortTransactions(transactions, 'amount', 'desc')
    expect(result[0].amount).toBe(-24.5)
  })

  it('sorts by merchant', () => {
    const result = sortTransactions(transactions, 'merchant', 'asc')
    expect(result[0].merchant).toBe('Amazon')
  })
})
