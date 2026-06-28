import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import SavingsIcon from '@mui/icons-material/Savings'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { Grid } from '@mui/material'
import { SummaryCard } from '@/components/dashboard/SummaryCard'
import type { DashboardSummary } from '@/types/dashboard'

interface SummaryCardsProps {
  summary: DashboardSummary | null
  loading?: boolean
}

export function SummaryCards({ summary, loading = false }: SummaryCardsProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <SummaryCard
          title="Current Balance"
          amount={summary?.currentBalance ?? 0}
          icon={AccountBalanceIcon}
          loading={loading}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <SummaryCard
          title="Monthly Income"
          amount={summary?.monthlyIncome ?? 0}
          icon={TrendingUpIcon}
          loading={loading}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <SummaryCard
          title="Monthly Expenses"
          amount={summary?.monthlyExpenses ?? 0}
          icon={ShoppingCartIcon}
          loading={loading}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <SummaryCard
          title="Remaining Budget"
          amount={summary?.remainingBudget ?? 0}
          icon={SavingsIcon}
          loading={loading}
        />
      </Grid>
    </Grid>
  )
}
