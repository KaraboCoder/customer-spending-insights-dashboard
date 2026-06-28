import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartContainer } from '@/components/charts/ChartContainer'
import type { IncomeExpenseComparison } from '@/types/dashboard'
import { formatCurrency } from '@/utils/formatCurrency'

interface IncomeExpensesChartProps {
  data: IncomeExpenseComparison[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

function formatTooltip(value: unknown): string {
  return formatCurrency(Number(value ?? 0))
}

export function IncomeExpensesChart({
  data,
  loading = false,
  error = false,
  onRetry,
}: IncomeExpensesChartProps) {
  return (
    <ChartContainer
      title="Income vs Expenses"
      loading={loading}
      error={error}
      empty={data.length === 0}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} aria-label="Income versus expenses by month">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
          <Tooltip formatter={formatTooltip} />
          <Legend />
          <Bar dataKey="income" fill="#2e7d32" name="Income" />
          <Bar dataKey="expenses" fill="#d32f2f" name="Expenses" />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
