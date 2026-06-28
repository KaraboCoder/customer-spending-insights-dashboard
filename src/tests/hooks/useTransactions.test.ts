import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useTransactions } from '@/hooks/useTransactions'
import * as transactionService from '@/services/transactions'
import { createWrapper } from '@/tests/test-utils'

describe('useTransactions', () => {
  it('fetches transactions', async () => {
    const mockTransactions = [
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
    ]

    vi.spyOn(transactionService, 'getTransactions').mockResolvedValue(
      mockTransactions,
    )

    const { result } = renderHook(() => useTransactions(), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual(mockTransactions)
    vi.restoreAllMocks()
  })
})
