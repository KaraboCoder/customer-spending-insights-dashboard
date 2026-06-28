import { Box, Button, Typography } from '@mui/material'
import type { ReactNode } from 'react'

interface LoadingStateProps {
  message?: string
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <Box sx={{ py: 4, textAlign: 'center' }}>
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  )
}

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'Something went wrong.',
  onRetry,
}: ErrorStateProps) {
  return (
    <Box sx={{ py: 4, textAlign: 'center' }}>
      <Typography color="error" gutterBottom>
        {message}
      </Typography>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry}>
          Retry
        </Button>
      )}
    </Box>
  )
}

interface EmptyStateProps {
  message?: string
}

export function EmptyState({
  message = 'No results found.',
}: EmptyStateProps) {
  return (
    <Box sx={{ py: 4, textAlign: 'center' }}>
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  )
}

interface StateContainerProps {
  children: ReactNode
}

export function StateContainer({ children }: StateContainerProps) {
  return <Box>{children}</Box>
}
