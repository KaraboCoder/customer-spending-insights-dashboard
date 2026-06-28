import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useDashboard } from '@/hooks/useDashboard'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-06-28',
    merchant: 'Whole Foods Market',
    category: 'Food' as const,
    amount: -100,
    status: 'completed' as const,
    description: 'Groceries',
    paymentMethod: 'Debit Card',
    reference: 'REF-001',
  },
  {
    id: 'txn-002',
    date: '2026-06-20',
    merchant: 'Acme Corp Payroll',
    category: 'Income' as const,
    amount: 5000,
    status: 'completed' as const,
    description: 'Salary',
    paymentMethod: 'Direct Deposit',
    reference: 'REF-002',
  },
]

describe('useDashboard', () => {
  it('returns dashboard metrics from transactions', () => {
    const { result } = renderHook(() => useDashboard(transactions))

    expect(result.current?.summary.monthlyIncome).toBe(5000)
    expect(result.current?.summary.monthlyExpenses).toBe(100)
    expect(result.current?.categorySpending).toHaveLength(1)
  })

  it('returns null when transactions are undefined', () => {
    const { result } = renderHook(() => useDashboard(undefined))
    expect(result.current).toBeNull()
  })
})
