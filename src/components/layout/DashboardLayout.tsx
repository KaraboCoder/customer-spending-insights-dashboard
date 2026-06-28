import { Box, Container } from '@mui/material'
import type { ReactNode } from 'react'
import { AppHeader } from '@/components/layout/AppHeader'

interface DashboardLayoutProps {
  children: ReactNode
  globalSearch?: string
  onGlobalSearchChange?: (value: string) => void
}

export function DashboardLayout({
  children,
  globalSearch,
  onGlobalSearchChange,
}: DashboardLayoutProps) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <AppHeader
        globalSearch={globalSearch}
        onGlobalSearchChange={onGlobalSearchChange}
      />
      <Container id="main-content" maxWidth="lg" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  )
}
