import { describe, expect, it } from 'vitest'
import { formatCurrency } from '@/utils/formatCurrency'

describe('formatCurrency', () => {
  it('formats positive amounts', () => {
    expect(formatCurrency(1200)).toBe('$1,200.00')
  })

  it('formats negative amounts', () => {
    expect(formatCurrency(-86.42)).toBe('-$86.42')
  })
})
