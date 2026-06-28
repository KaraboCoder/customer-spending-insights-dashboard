import { describe, expect, it, vi } from 'vitest'
import { login } from '@/services/auth'

describe('auth service', () => {
  it('returns user for valid credentials', async () => {
    vi.useFakeTimers()

    const promise = login({
      email: 'john.doe@example.com',
      password: 'password123',
    })
    await vi.advanceTimersByTimeAsync(300)
    const result = await promise

    expect(result.email).toBe('john.doe@example.com')
    vi.useRealTimers()
  })

  it('rejects invalid credentials', async () => {
    vi.useFakeTimers()

    const promise = login({
      email: 'john.doe@example.com',
      password: 'wrong',
    })
    const assertion = expect(promise).rejects.toThrow('Invalid email or password')
    await vi.advanceTimersByTimeAsync(300)
    await assertion

    vi.useRealTimers()
  })
})
