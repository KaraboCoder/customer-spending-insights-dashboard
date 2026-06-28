import type {
  CategorySpending,
  DashboardSummary,
  IncomeExpenseComparison,
  MerchantSpending,
  MonthlySpending,
} from '@/types/dashboard'
import type { Transaction, TransactionCategory } from '@/types/transaction'
import { formatMonth } from '@/utils/formatDate'

function getCurrentMonthPrefix(referenceDate = new Date()): string {
  const year = referenceDate.getFullYear()
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

function sumAmounts(transactions: Transaction[]): number {
  return transactions.reduce((total, transaction) => total + transaction.amount, 0)
}

export function calculateDashboardSummary(
  transactions: Transaction[],
  referenceDate = new Date(),
): DashboardSummary {
  const currentMonthPrefix = getCurrentMonthPrefix(referenceDate)

  const currentMonthTransactions = transactions.filter((transaction) =>
    transaction.date.startsWith(currentMonthPrefix),
  )

  const monthlyIncome = sumAmounts(
    currentMonthTransactions.filter((transaction) => transaction.amount > 0),
  )
  const monthlyExpenses = Math.abs(
    sumAmounts(
      currentMonthTransactions.filter((transaction) => transaction.amount < 0),
    ),
  )

  return {
    monthlyIncome,
    monthlyExpenses,
    transactionsThisMonth: currentMonthTransactions.length,
  }
}

export function calculateMonthlySpending(
  transactions: Transaction[],
): MonthlySpending[] {
  const spendingByMonth = new Map<string, number>()

  transactions
    .filter((transaction) => transaction.amount < 0)
    .forEach((transaction) => {
      const month = formatMonth(transaction.date)
      const current = spendingByMonth.get(month) ?? 0
      spendingByMonth.set(month, current + Math.abs(transaction.amount))
    })

  return Array.from(spendingByMonth.entries())
    .map(([month, amount]) => ({ month, amount }))
    .sort((left, right) => left.month.localeCompare(right.month))
}

export function calculateCategorySpending(
  transactions: Transaction[],
): CategorySpending[] {
  const spendingByCategory = new Map<TransactionCategory, number>()

  transactions
    .filter(
      (transaction) => transaction.amount < 0 && transaction.category !== 'Income',
    )
    .forEach((transaction) => {
      const current = spendingByCategory.get(transaction.category) ?? 0
      spendingByCategory.set(
        transaction.category,
        current + Math.abs(transaction.amount),
      )
    })

  return Array.from(spendingByCategory.entries()).map(([category, amount]) => ({
    category,
    amount,
  }))
}

export function calculateIncomeVsExpenses(
  transactions: Transaction[],
): IncomeExpenseComparison[] {
  const byMonth = new Map<string, { income: number; expenses: number }>()

  transactions.forEach((transaction) => {
    const month = formatMonth(transaction.date)
    const current = byMonth.get(month) ?? { income: 0, expenses: 0 }
    if (transaction.amount > 0) {
      current.income += transaction.amount
    } else {
      current.expenses += Math.abs(transaction.amount)
    }
    byMonth.set(month, current)
  })

  return Array.from(byMonth.entries())
    .map(([month, values]) => ({ month, ...values }))
    .sort((a, b) => a.month.localeCompare(b.month))
}

export function calculateTopMerchants(
  transactions: Transaction[],
  limit = 8,
): MerchantSpending[] {
  const byMerchant = new Map<string, number>()

  transactions
    .filter((transaction) => transaction.amount < 0)
    .forEach((transaction) => {
      const current = byMerchant.get(transaction.merchant) ?? 0
      byMerchant.set(transaction.merchant, current + Math.abs(transaction.amount))
    })

  return Array.from(byMerchant.entries())
    .map(([merchant, amount]) => ({ merchant, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit)
}

export function dashboardMetrics(transactions: Transaction[]) {
  return {
    summary: calculateDashboardSummary(transactions),
    monthlySpending: calculateMonthlySpending(transactions),
    categorySpending: calculateCategorySpending(transactions),
    incomeVsExpenses: calculateIncomeVsExpenses(transactions),
    topMerchants: calculateTopMerchants(transactions),
  }
}
