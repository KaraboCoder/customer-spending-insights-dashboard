import type { TransactionCategory } from './transaction'

export interface DashboardSummary {
  currentBalance: number
  monthlyIncome: number
  monthlyExpenses: number
  remainingBudget: number
}

export interface MonthlySpending {
  month: string
  amount: number
}

export interface CategorySpending {
  category: TransactionCategory
  amount: number
}

export interface TransactionFilters {
  category: TransactionCategory | 'all'
  merchantSearch: string
  startDate: string
  endDate: string
}

export const DEFAULT_FILTERS: TransactionFilters = {
  category: 'all',
  merchantSearch: '',
  startDate: '',
  endDate: '',
}
