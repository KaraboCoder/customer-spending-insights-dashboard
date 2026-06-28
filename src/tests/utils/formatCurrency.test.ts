import { describe, expect, it } from 'vitest'
import { formatCurrency } from '@/utils/formatCurrency'

describe('formatCurrency', () => {
  it('formats positive amounts in ZAR', () => {
    const formatted = formatCurrency(1200)
    expect(formatted).toMatch(/R/)
    expect(formatted).toContain('1')
  })

  it('formats negative amounts in ZAR', () => {
    const formatted = formatCurrency(-86.42)
    expect(formatted).toMatch(/R/)
    expect(formatted).toContain('86')
  })
})
