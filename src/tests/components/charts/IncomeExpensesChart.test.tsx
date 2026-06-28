import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { IncomeExpensesChart } from '@/components/charts/IncomeExpensesChart'
import { renderWithProviders } from '@/tests/test-utils'

describe('IncomeExpensesChart', () => {
  it('renders chart title', () => {
    renderWithProviders(
      <IncomeExpensesChart
        data={[
          { month: 'Mar 2026', income: 52000, expenses: 1200 },
        ]}
      />,
    )

    expect(screen.getByText('Income vs Expenses')).toBeInTheDocument()
  })

  it('renders empty state', () => {
    renderWithProviders(<IncomeExpensesChart data={[]} />)
    expect(screen.getByText(/no spending data available/i)).toBeInTheDocument()
  })
})
