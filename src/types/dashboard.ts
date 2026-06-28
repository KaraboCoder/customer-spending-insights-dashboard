import type { TransactionCategory } from './transaction'

export interface DashboardSummary {
  monthlyIncome: number
  monthlyExpenses: number
  transactionsThisMonth: number
}

export interface MonthlySpending {
  month: string
  amount: number
}

export interface CategorySpending {
  category: TransactionCategory
  amount: number
}

export interface IncomeExpenseComparison {
  month: string
  income: number
  expenses: number
}

export interface MerchantSpending {
  merchant: string
  amount: number
}

export interface TransactionFilters {
  category: TransactionCategory | 'all'
  merchantSearch: string
  startDate: string
  endDate: string
  transactionType: 'all' | 'income' | 'expense'
  globalSearch: string
}

export const DEFAULT_FILTERS: TransactionFilters = {
  category: 'all',
  merchantSearch: '',
  startDate: '',
  endDate: '',
  transactionType: 'all',
  globalSearch: '',
}
