import { describe, expect, it } from 'vitest'
import { sortTransactions } from '@/utils/sortTransactions'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-06-30',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -245.5,
    status: 'completed' as const,
    description: 'Ride to Sandton',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-20260630-001',
  },
  {
    id: 'txn-002',
    date: '2026-06-28',
    merchant: 'Takealot',
    category: 'Shopping' as const,
    amount: -1299.99,
    status: 'pending' as const,
    description: 'Home office supplies',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-20260628-002',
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
    expect(result[0].amount).toBe(-245.5)
  })

  it('sorts by merchant', () => {
    const result = sortTransactions(transactions, 'merchant', 'asc')
    expect(result[0].merchant).toBe('Takealot')
  })
})
