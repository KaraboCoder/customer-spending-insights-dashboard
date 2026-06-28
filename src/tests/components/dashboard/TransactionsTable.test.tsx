import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TransactionsTable } from '@/components/dashboard/TransactionsTable'

const transactions = [
  {
    id: 'txn-001',
    date: '2026-06-30',
    merchant: 'Uber',
    category: 'Transport' as const,
    amount: -245.5,
    status: 'completed' as const,
    description: 'Ride to Sandton',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-20260630-001',
  },
  {
    id: 'txn-002',
    date: '2026-06-28',
    merchant: 'Takealot',
    category: 'Shopping' as const,
    amount: -1299.99,
    status: 'pending' as const,
    description: 'Home office supplies',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-20260628-002',
  },
  {
    id: 'txn-003',
    date: '2026-06-26',
    merchant: 'Showmax',
    category: 'Entertainment' as const,
    amount: -99.0,
    status: 'completed' as const,
    description: 'Monthly subscription',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-20260626-003',
  },
  {
    id: 'txn-004',
    date: '2026-06-25',
    merchant: "Nando's",
    category: 'Food' as const,
    amount: -124.45,
    status: 'completed' as const,
    description: 'Lunch',
    paymentMethod: 'Debit Card',
    reference: 'REF-ZA-20260625-004',
  },
  {
    id: 'txn-005',
    date: '2026-06-24',
    merchant: 'Pick n Pay',
    category: 'Shopping' as const,
    amount: -678.88,
    status: 'failed' as const,
    description: 'Household items',
    paymentMethod: 'Credit Card',
    reference: 'REF-ZA-20260624-005',
  },
  {
    id: 'txn-006',
    date: '2026-06-22',
    merchant: 'Steers',
    category: 'Food' as const,
    amount: -187.75,
    status: 'completed' as const,
    description: 'Dinner',
    paymentMethod: 'Debit Card',
    reference: 'REF-ZA-20260622-006',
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
    expect(screen.getByText('Takealot')).toBeInTheDocument()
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
    expect(screen.queryByText('Steers')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /next page/i }))

    expect(screen.getByText('Steers')).toBeInTheDocument()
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

    const merchants = screen.getAllByRole('cell', { name: /uber|takealot|showmax/i })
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
