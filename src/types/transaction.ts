export const TRANSACTION_STATUSES = ['completed', 'pending', 'failed'] as const

export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number]

export const TRANSACTION_CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Utilities',
  'Healthcare',
  'Income',
] as const

export type TransactionCategory = (typeof TRANSACTION_CATEGORIES)[number]

export interface Transaction {
  id: string
  date: string
  merchant: string
  category: TransactionCategory
  amount: number
  status: TransactionStatus
  description: string
  paymentMethod: string
  reference: string
}
