import { TRANSACTIONS } from '@/constants/transactions'
import type { Transaction } from '@/types/transaction'

const FETCH_DELAY_MS = 300

function delay<T>(value: T, ms = FETCH_DELAY_MS): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms)
  })
}

export async function getTransactions(): Promise<Transaction[]> {
  return delay([...TRANSACTIONS])
}

export async function getTransactionById(id: string): Promise<Transaction> {
  const transaction = TRANSACTIONS.find((item) => item.id === id)

  if (!transaction) {
    return new Promise((_, reject) => {
      setTimeout(
        () => reject(new Error(`Transaction ${id} not found`)),
        FETCH_DELAY_MS,
      )
    })
  }

  return delay({ ...transaction })
}
