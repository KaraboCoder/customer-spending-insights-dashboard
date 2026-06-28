import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { store } from '@/app/store'
import { LoginPage } from '@/features/auth/LoginPage'
import * as authService from '@/services/auth'

function renderLoginPage() {
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </Provider>,
  )
}

describe('LoginPage', () => {
  it('shows email validation error for invalid email', async () => {
    const user = userEvent.setup()
    renderLoginPage()

    await user.type(screen.getByLabelText(/email/i), 'not-an-email')
    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(await screen.findByText(/enter a valid email/i)).toBeInTheDocument()
  })

  it('shows password validation error for short password', async () => {
    const user = userEvent.setup()
    renderLoginPage()

    await user.type(screen.getByLabelText(/email/i), 'nomsa.dlamini@example.com')
    await user.type(screen.getByLabelText(/password/i), '123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(
      await screen.findByText(/password must be at least 6 characters/i),
    ).toBeInTheDocument()
  })

  it('logs in successfully with valid credentials', async () => {
    const user = userEvent.setup()
    const loginSpy = vi.spyOn(authService, 'login').mockResolvedValue({
      id: 'user-1',
      name: 'Nomsa Dlamini',
      email: 'nomsa.dlamini@example.com',
    })

    renderLoginPage()

    await user.type(screen.getByLabelText(/email/i), 'nomsa.dlamini@example.com')
    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(loginSpy).toHaveBeenCalledWith({
        email: 'nomsa.dlamini@example.com',
        password: 'password123',
      })
    })

    loginSpy.mockRestore()
  })

  it('shows error on login failure', async () => {
    const user = userEvent.setup()
    vi.spyOn(authService, 'login').mockRejectedValue(
      new Error('Invalid email or password'),
    )

    renderLoginPage()

    await user.type(screen.getByLabelText(/email/i), 'nomsa.dlamini@example.com')
    await user.type(screen.getByLabelText(/password/i), 'wrongpassword')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(
      await screen.findByText(/invalid email or password/i),
    ).toBeInTheDocument()

    vi.restoreAllMocks()
  })
})
