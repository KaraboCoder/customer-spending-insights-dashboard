import { describe, expect, it } from 'vitest'
import authReducer, { loginSuccess, logout } from '@/features/auth/authSlice'

describe('authSlice', () => {
  it('handles loginSuccess', () => {
    const state = authReducer(
      undefined,
      loginSuccess({
        user: {
          id: 'user-1',
          name: 'John Doe',
          email: 'john.doe@example.com',
        },
        token: 'mock-token',
      }),
    )

    expect(state.isAuthenticated).toBe(true)
    expect(state.user?.name).toBe('John Doe')
    expect(state.token).toBe('mock-token')
  })

  it('handles logout', () => {
    const loggedInState = authReducer(
      undefined,
      loginSuccess({
        user: {
          id: 'user-1',
          name: 'John Doe',
          email: 'john.doe@example.com',
        },
        token: 'mock-token',
      }),
    )

    const state = authReducer(loggedInState, logout())

    expect(state.isAuthenticated).toBe(false)
    expect(state.user).toBeNull()
    expect(state.token).toBeNull()
  })
})
