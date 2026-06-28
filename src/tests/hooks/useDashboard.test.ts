import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useDashboard } from '@/hooks/useDashboard'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-06-30',
    merchant: 'Checkers',
    category: 'Food' as const,
    amount: -862.42,
    status: 'completed' as const,
    description: 'Weekly groceries',
    paymentMethod: 'Debit Card',
    reference: 'REF-ZA-20260630-001',
  },
  {
    id: 'txn-002',
    date: '2026-06-20',
    merchant: 'Standard Bank Payroll',
    category: 'Income' as const,
    amount: 52000,
    status: 'completed' as const,
    description: 'Monthly salary',
    paymentMethod: 'Direct Deposit',
    reference: 'REF-ZA-20260620-002',
  },
]

describe('useDashboard', () => {
  it('returns dashboard metrics from transactions', () => {
    const { result } = renderHook(() => useDashboard(transactions))

    expect(result.current?.summary.monthlyIncome).toBe(52000)
    expect(result.current?.summary.monthlyExpenses).toBe(862.42)
    expect(result.current?.categorySpending).toHaveLength(1)
  })

  it('returns null when transactions are undefined', () => {
    const { result } = renderHook(() => useDashboard(undefined))
    expect(result.current).toBeNull()
  })
})
