import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import { ProtectedRoute } from '@/app/ProtectedRoute'
import authReducer from '@/features/auth/authSlice'

function renderProtectedRoute(isAuthenticated: boolean) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        isAuthenticated,
        user: isAuthenticated
          ? {
              id: 'user-1',
              name: 'Nomsa Dlamini',
              email: 'nomsa.dlamini@example.com',
            }
          : null,
        token: isAuthenticated ? 'token' : null,
      },
    },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<div>Dashboard Content</div>} />
          </Route>
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('ProtectedRoute', () => {
  it('renders child route when authenticated', () => {
    renderProtectedRoute(true)
    expect(screen.getByText('Dashboard Content')).toBeInTheDocument()
  })

  it('redirects to login when unauthenticated', () => {
    renderProtectedRoute(false)
    expect(screen.getByText('Login Page')).toBeInTheDocument()
  })
})
