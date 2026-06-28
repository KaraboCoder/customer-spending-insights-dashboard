import { Paper, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/common/StateComponents'

interface ChartContainerProps {
  title: string
  loading?: boolean
  error?: boolean
  empty?: boolean
  onRetry?: () => void
  children: ReactNode
}

export function ChartContainer({
  title,
  loading = false,
  error = false,
  empty = false,
  onRetry,
  children,
}: ChartContainerProps) {
  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      {loading && <LoadingState message="Loading chart..." />}
      {!loading && error && (
        <ErrorState message="Unable to load chart data." onRetry={onRetry} />
      )}
      {!loading && !error && empty && (
        <EmptyState message="No spending data available." />
      )}
      {!loading && !error && !empty && children}
    </Paper>
  )
}
