import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { renderWithProviders } from '@/tests/test-utils'
import * as transactionsService from '@/services/transactions'

describe('DashboardPage', () => {
  it('renders dashboard heading and summary region', async () => {
    vi.spyOn(transactionsService, 'getTransactions').mockResolvedValue([
      {
        id: 'txn-001',
        date: '2026-03-28',
        merchant: 'Checkers',
        category: 'Food',
        amount: -862.42,
        status: 'completed',
        description: 'Groceries',
        paymentMethod: 'Debit Card',
        reference: 'REF-ZA-001',
      },
    ])

    renderWithProviders(<DashboardPage />)

    expect(screen.getByRole('heading', { name: /customer spending dashboard/i })).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByRole('region', { name: /financial summary/i })).toBeInTheDocument()
    })

    vi.restoreAllMocks()
  })
})
