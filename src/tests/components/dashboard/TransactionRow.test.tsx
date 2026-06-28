import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TransactionRow } from '@/components/dashboard/TransactionRow'

const transaction = {
  id: 'txn-001',
  date: '2026-06-30',
  merchant: 'Uber',
  category: 'Transport' as const,
  amount: -245.5,
  status: 'completed' as const,
  description: 'Ride to Sandton',
  paymentMethod: 'Credit Card',
  reference: 'REF-ZA-20260630-001',
}

describe('TransactionRow', () => {
  it('renders transaction data', () => {
    render(<TransactionRow transaction={transaction} onClick={vi.fn()} />)

    expect(screen.getByText('Uber')).toBeInTheDocument()
    expect(screen.getByText('Transport')).toBeInTheDocument()
    expect(screen.getByText('completed')).toBeInTheDocument()
  })

  it('calls onClick when row is clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<TransactionRow transaction={transaction} onClick={onClick} />)

    await user.click(screen.getByText('Uber'))
    expect(onClick).toHaveBeenCalledWith(transaction)
  })
})
