import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TransactionDrawer } from '@/features/transactions/TransactionDrawer'
import { renderWithProviders } from '@/tests/test-utils'

describe('TransactionDrawer', () => {
  it('renders transaction details when open', async () => {
    renderWithProviders(
      <TransactionDrawer
        open
        transactionId="txn-001"
        onClose={() => undefined}
      />,
    )

    expect(await screen.findByText('Transaction Details')).toBeInTheDocument()
    expect(await screen.findByText('Checkers')).toBeInTheDocument()
    expect(await screen.findByText('Weekly groceries')).toBeInTheDocument()
    expect(await screen.findByText('REF-ZA-20260630-001')).toBeInTheDocument()
  })

  it('shows loading state initially', () => {
    renderWithProviders(
      <TransactionDrawer
        open
        transactionId="txn-001"
        onClose={() => undefined}
      />,
    )

    expect(screen.getByText(/loading transaction details/i)).toBeInTheDocument()
  })
})
