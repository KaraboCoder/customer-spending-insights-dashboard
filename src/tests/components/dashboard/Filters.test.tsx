import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Filters } from '@/components/dashboard/Filters'
import { DEFAULT_FILTERS } from '@/types/dashboard'

describe('Filters', () => {
  it('renders filter controls', () => {
    render(<Filters filters={DEFAULT_FILTERS} onChange={vi.fn()} />)

    expect(screen.getByLabelText(/category/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/search merchant/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/start date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/end date/i)).toBeInTheDocument()
  })

  it('calls onChange when merchant search updates', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<Filters filters={DEFAULT_FILTERS} onChange={onChange} />)

    await user.type(screen.getByLabelText(/search merchant/i), 'Uber')

    expect(onChange).toHaveBeenCalled()
  })
})
