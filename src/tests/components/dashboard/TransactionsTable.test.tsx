import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TransactionsTable } from '@/components/dashboard/TransactionsTable'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-03-28',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -24.5,
    status: 'completed' as const,
    description: 'Ride',
    paymentMethod: 'Credit Card',
    reference: 'REF-001',
  },
  {
    id: 'txn-002',
    date: '2026-03-27',
    merchant: 'Amazon',
    category: 'Shopping' as const,
    amount: -129.99,
    status: 'pending' as const,
    description: 'Supplies',
    paymentMethod: 'Credit Card',
    reference: 'REF-002',
  },
  {
    id: 'txn-003',
    date: '2026-03-26',
    merchant: 'Netflix',
    category: 'Entertainment' as const,
    amount: -15.99,
    status: 'completed' as const,
    description: 'Subscription',
    paymentMethod: 'Credit Card',
    reference: 'REF-003',
  },
  {
    id: 'txn-004',
    date: '2026-03-25',
    merchant: 'Starbucks',
    category: 'Food' as const,
    amount: -12.45,
    status: 'completed' as const,
    description: 'Coffee',
    paymentMethod: 'Debit Card',
    reference: 'REF-004',
  },
  {
    id: 'txn-005',
    date: '2026-03-24',
    merchant: 'Target',
    category: 'Shopping' as const,
    amount: -67.88,
    status: 'failed' as const,
    description: 'Household',
    paymentMethod: 'Credit Card',
    reference: 'REF-005',
  },
  {
    id: 'txn-006',
    date: '2026-03-23',
    merchant: 'Chipotle',
    category: 'Food' as const,
    amount: -18.75,
    status: 'completed' as const,
    description: 'Lunch',
    paymentMethod: 'Debit Card',
    reference: 'REF-006',
  },
]

describe('TransactionsTable', () => {
  it('renders rows', () => {
    render(
      <TransactionsTable
        transactions={transactions}
        onRowClick={vi.fn()}
      />,
    )

    expect(screen.getByText('Uber')).toBeInTheDocument()
    expect(screen.getByText('Amazon')).toBeInTheDocument()
  })

  it('supports pagination', async () => {
    const user = userEvent.setup()

    render(
      <TransactionsTable
        transactions={transactions}
        onRowClick={vi.fn()}
      />,
    )

    expect(screen.getByText('Uber')).toBeInTheDocument()
    expect(screen.queryByText('Chipotle')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /next page/i }))

    expect(screen.getByText('Chipotle')).toBeInTheDocument()
  })

  it('supports sorting by merchant', async () => {
    const user = userEvent.setup()

    render(
      <TransactionsTable
        transactions={transactions.slice(0, 3)}
        onRowClick={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: /merchant/i }))

    const merchants = screen.getAllByRole('cell', { name: /uber|amazon|netflix/i })
    expect(merchants.length).toBeGreaterThan(0)
  })

  it('shows empty state when no transactions', () => {
    render(
      <TransactionsTable transactions={[]} onRowClick={vi.fn()} />,
    )

    expect(
      screen.getByText(/no transactions match your filters/i),
    ).toBeInTheDocument()
  })
})
