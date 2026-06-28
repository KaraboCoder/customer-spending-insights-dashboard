import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { Grid } from '@mui/material'
import { SummaryCard } from '@/components/dashboard/SummaryCard'
import { ErrorState } from '@/components/common/StateComponents'
import type { DashboardSummary } from '@/types/dashboard'

interface SummaryCardsProps {
  summary: DashboardSummary | null
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export function SummaryCards({
  summary,
  loading = false,
  error = false,
  onRetry,
}: SummaryCardsProps) {
  if (error) {
    return (
      <ErrorState
        message="Failed to load dashboard summary."
        onRetry={onRetry}
      />
    )
  }

  return (
    <Grid container spacing={2} role="region" aria-label="Financial summary">
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <SummaryCard
          title="Monthly Income"
          amount={summary?.monthlyIncome ?? 0}
          icon={TrendingUpIcon}
          loading={loading}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <SummaryCard
          title="Monthly Expenses"
          amount={summary?.monthlyExpenses ?? 0}
          icon={ShoppingCartIcon}
          loading={loading}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <SummaryCard
          title="Transactions This Month"
          count={summary?.transactionsThisMonth ?? 0}
          icon={ReceiptLongIcon}
          loading={loading}
          formatAsCurrency={false}
        />
      </Grid>
    </Grid>
  )
}
