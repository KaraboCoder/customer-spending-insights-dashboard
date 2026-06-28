import { screen } from '@testing-library/react'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import { describe, expect, it } from 'vitest'
import { SummaryCard } from '@/components/dashboard/SummaryCard'
import { renderWithProviders } from '@/tests/test-utils'

describe('SummaryCard', () => {
  it('renders title', () => {
    renderWithProviders(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
      />,
    )

    expect(screen.getByText('Current Balance')).toBeInTheDocument()
  })

  it('renders amount in ZAR', () => {
    renderWithProviders(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
      />,
    )

    expect(screen.getByText(/R/)).toBeInTheDocument()
  })

  it('renders icon', () => {
    renderWithProviders(
      <SummaryCard
        title="Current Balance"
        amount={1200}
        icon={AccountBalanceIcon}
      />,
    )

    expect(screen.getByTestId('AccountBalanceIcon')).toBeInTheDocument()
  })

  it('shows loading state', () => {
    const { container } = renderWithProviders(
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
