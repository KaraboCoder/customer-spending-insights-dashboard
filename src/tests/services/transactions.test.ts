import { describe, expect, it, vi } from 'vitest'
import { getTransactions, getTransactionById } from '@/services/transactions'

describe('transactions service', () => {
  it('returns all transactions', async () => {
    vi.useFakeTimers()

    const promise = getTransactions()
    await vi.advanceTimersByTimeAsync(300)
    const result = await promise

    expect(result.length).toBeGreaterThan(0)
    vi.useRealTimers()
  })

  it('returns a transaction by id', async () => {
    vi.useFakeTimers()

    const promise = getTransactionById('txn-001')
    await vi.advanceTimersByTimeAsync(300)
    const result = await promise

    expect(result.id).toBe('txn-001')
    vi.useRealTimers()
  })

  it('rejects when transaction is not found', async () => {
    vi.useFakeTimers()

    const promise = getTransactionById('missing-id')
    const assertion = expect(promise).rejects.toThrow(
      'Transaction missing-id not found',
    )
    await vi.advanceTimersByTimeAsync(300)
    await assertion

    vi.useRealTimers()
  })
})
