import { describe, expect, it } from 'vitest'
import {
  calculateDashboardSummary,
  calculateIncomeVsExpenses,
  calculateMonthlySpending,
  calculateTopMerchants,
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
    reference: 'REF-ZA-001',
  },
  {
    id: 'txn-002',
    date: '2026-03-20',
    merchant: 'Standard Bank Payroll',
    category: 'Income' as const,
    amount: 50000,
    status: 'completed' as const,
    description: 'Salary',
    paymentMethod: 'Direct Deposit',
    reference: 'REF-ZA-002',
  },
  {
    id: 'txn-003',
    date: '2026-02-15',
    merchant: 'Showmax',
    category: 'Entertainment' as const,
    amount: -199,
    status: 'completed' as const,
    description: 'Subscription',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-003',
  },
]

describe('dashboardMetrics', () => {
  it('calculates summary metrics', () => {
    const summary = calculateDashboardSummary(
      transactions,
      new Date('2026-03-30'),
    )

    expect(summary.monthlyIncome).toBe(50000)
    expect(summary.monthlyExpenses).toBe(100)
    expect(summary.transactionsThisMonth).toBe(2)
  })

  it('calculates monthly spending', () => {
    const monthly = calculateMonthlySpending(transactions)
    expect(monthly.length).toBeGreaterThan(0)
  })

  it('calculates income vs expenses', () => {
    const comparison = calculateIncomeVsExpenses(transactions)
    expect(comparison.length).toBeGreaterThan(0)
    expect(comparison[0]).toHaveProperty('income')
    expect(comparison[0]).toHaveProperty('expenses')
  })

  it('calculates top merchants', () => {
    const merchants = calculateTopMerchants(transactions)
    expect(merchants[0]?.merchant).toBe('Showmax')
  })

  it('returns full metrics object', () => {
    const metrics = dashboardMetrics(transactions)
    expect(metrics.summary).toBeDefined()
    expect(metrics.monthlySpending).toBeDefined()
    expect(metrics.categorySpending).toBeDefined()
    expect(metrics.incomeVsExpenses).toBeDefined()
    expect(metrics.topMerchants).toBeDefined()
  })
})
