import { render, screen } from '@testing-library/react'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import { describe, expect, it } from 'vitest'
import { SummaryCard } from '@/components/dashboard/SummaryCard'

describe('SummaryCard', () => {
  it('renders title', () => {
    render(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
      />,
    )

    expect(screen.getByText('Current Balance')).toBeInTheDocument()
  })

  it('renders amount', () => {
    render(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
      />,
    )

    expect(screen.getByText('$1,200.00')).toBeInTheDocument()
  })

  it('renders icon', () => {
    render(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
      />,
    )

    expect(screen.getByTestId('AccountBalanceIcon')).toBeInTheDocument()
  })

  it('shows loading state', () => {
    const { container } = render(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
        loading
      />,
    )

    expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument()
  })
})
