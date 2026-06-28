import { describe, expect, it } from 'vitest'
import { formatDate, formatMonth } from '@/utils/formatDate'

describe('formatDate', () => {
  it('formats a date string', () => {
    expect(formatDate('2026-03-28')).toBe('Mar 28, 2026')
  })

  it('formats a month label', () => {
    expect(formatMonth('2026-03-28')).toBe('Mar 2026')
  })
})
