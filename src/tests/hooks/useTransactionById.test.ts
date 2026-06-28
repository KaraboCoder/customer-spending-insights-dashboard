import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useTransactionById } from '@/hooks/useTransactionById'
import { createWrapper } from '@/tests/test-utils'

describe('useTransactionById', () => {
  it('fetches transaction by id', async () => {
    const { result } = renderHook(() => useTransactionById('txn-001'), {
      wrapper: createWrapper(),
    })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data?.merchant).toBe('Checkers')
  })

  it('does not fetch when id is null', () => {
    const { result } = renderHook(() => useTransactionById(null), {
      wrapper: createWrapper(),
    })

    expect(result.current.fetchStatus).toBe('idle')
  })
})
