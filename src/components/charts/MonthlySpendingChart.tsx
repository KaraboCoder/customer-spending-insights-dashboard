import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartContainer } from '@/components/charts/ChartContainer'
import type { MonthlySpending } from '@/types/dashboard'
import { formatCurrency } from '@/utils/formatCurrency'

interface MonthlySpendingChartProps {
  data: MonthlySpending[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export function MonthlySpendingChart({
  data,
  loading = false,
  error = false,
  onRetry,
}: MonthlySpendingChartProps) {
  return (
    <ChartContainer
      title="Monthly Spending"
      loading={loading}
      error={error}
      empty={data.length === 0}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => formatCurrency(value)} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#1976d2"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
