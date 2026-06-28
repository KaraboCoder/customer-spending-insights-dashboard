import { describe, expect, it } from 'vitest'
import {
  calculateDashboardSummary,
  calculateMonthlySpending,
  dashboardMetrics,
} from '@/utils/dashboardMetrics'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-03-28',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -100,
    status: 'completed' as const,
    description: 'Ride',
    paymentMethod: 'Credit Card',
    reference: 'REF-001',
  },
  {
    id: 'txn-002',
    date: '2026-03-20',
    merchant: 'Acme Corp Payroll',
    category: 'Income' as const,
    amount: 5000,
    status: 'completed' as const,
    description: 'Salary',
    paymentMethod: 'Direct Deposit',
    reference: 'REF-002',
  },
  {
    id: 'txn-003',
    date: '2026-02-15',
    merchant: 'Netflix',
    category: 'Entertainment' as const,
    amount: -15.99,
    status: 'completed' as const,
    description: 'Subscription',
    paymentMethod: 'Credit Card',
    reference: 'REF-003',
  },
]

describe('dashboardMetrics', () => {
  it('calculates summary metrics', () => {
    const summary = calculateDashboardSummary(
      transactions,
      new Date('2026-03-30'),
    )

    expect(summary.monthlyIncome).toBe(5000)
    expect(summary.monthlyExpenses).toBe(100)
    expect(summary.currentBalance).toBe(4884.01)
  })

  it('calculates monthly spending', () => {
    const monthly = calculateMonthlySpending(transactions)
    expect(monthly.length).toBeGreaterThan(0)
  })

  it('returns full metrics object', () => {
    const metrics = dashboardMetrics(transactions)
    expect(metrics.summary).toBeDefined()
    expect(metrics.monthlySpending).toBeDefined()
    expect(metrics.categorySpending).toBeDefined()
  })
})
