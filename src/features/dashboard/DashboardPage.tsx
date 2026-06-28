import { Box, Typography } from '@mui/material'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { CategoryPieChart } from '@/components/charts/CategoryPieChart'
import { MonthlySpendingChart } from '@/components/charts/MonthlySpendingChart'
import { Filters } from '@/components/dashboard/Filters'
import { SummaryCards } from '@/components/dashboard/SummaryCards'
import { TransactionsTable } from '@/components/dashboard/TransactionsTable'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { TransactionDrawer } from '@/features/transactions/TransactionDrawer'
import { useDashboard } from '@/hooks/useDashboard'
import { useFilteredTransactions } from '@/hooks/useFilteredTransactions'
import { useTransactions } from '@/hooks/useTransactions'
import { DEFAULT_FILTERS } from '@/types/dashboard'
import type { Transaction } from '@/types/transaction'

export function DashboardPage() {
  const queryClient = useQueryClient()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null)

  const { data, isLoading, isError } = useTransactions()
  const filteredTransactions = useFilteredTransactions(data, filters)
  const metrics = useDashboard(filteredTransactions)

  const handleRetry = () => {
    void queryClient.invalidateQueries({ queryKey: ['transactions'] })
  }

  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>
        Customer Spending Dashboard
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
        <SummaryCards summary={metrics?.summary ?? null} loading={isLoading} />

        <Filters filters={filters} onChange={setFilters} />

        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          }}
        >
          <MonthlySpendingChart
            data={metrics?.monthlySpending ?? []}
            loading={isLoading}
            error={isError}
            onRetry={handleRetry}
          />
          <CategoryPieChart
            data={metrics?.categorySpending ?? []}
            loading={isLoading}
            error={isError}
            onRetry={handleRetry}
          />
        </Box>

        <TransactionsTable
          transactions={filteredTransactions}
          loading={isLoading}
          error={isError}
          onRetry={handleRetry}
          onRowClick={setSelectedTransaction}
        />
      </Box>

      <TransactionDrawer
        open={Boolean(selectedTransaction)}
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </DashboardLayout>
  )
}
