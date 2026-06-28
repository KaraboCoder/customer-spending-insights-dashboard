import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TopMerchantsChart } from '@/components/charts/TopMerchantsChart'
import { renderWithProviders } from '@/tests/test-utils'

describe('TopMerchantsChart', () => {
  it('renders chart title', () => {
    renderWithProviders(
      <TopMerchantsChart
        data={[{ merchant: 'Takealot', amount: 2500 }]}
      />,
    )

    expect(screen.getByText('Top Merchants')).toBeInTheDocument()
  })

  it('renders empty state', () => {
    renderWithProviders(<TopMerchantsChart data={[]} />)
    expect(screen.getByText(/no spending data available/i)).toBeInTheDocument()
  })
})
