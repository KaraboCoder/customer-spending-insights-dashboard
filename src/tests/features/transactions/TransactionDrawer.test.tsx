import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TransactionDrawer } from '@/features/transactions/TransactionDrawer'

const transaction = {
  id: 'txn-001',
  date: '2026-03-28',
  merchant: 'Uber',
  category: 'Transport' as const,
  amount: -24.5,
  status: 'completed' as const,
  description: 'Ride to downtown',
  paymentMethod: 'Credit Card',
  reference: 'REF-001',
}

describe('TransactionDrawer', () => {
  it('renders transaction details when open', () => {
    render(
      <TransactionDrawer
        open
        transaction={transaction}
        onClose={() => undefined}
      />,
    )

    expect(screen.getByText('Transaction Details')).toBeInTheDocument()
    expect(screen.getByText('Uber')).toBeInTheDocument()
    expect(screen.getByText('Ride to downtown')).toBeInTheDocument()
    expect(screen.getByText('REF-001')).toBeInTheDocument()
  })
})
