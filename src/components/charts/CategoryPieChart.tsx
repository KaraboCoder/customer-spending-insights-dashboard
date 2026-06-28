import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { ChartContainer } from '@/components/charts/ChartContainer'
import type { CategorySpending } from '@/types/dashboard'
import { formatCurrency } from '@/utils/formatCurrency'

const COLORS = [
  '#1976d2',
  '#2e7d32',
  '#ed6c02',
  '#9c27b0',
  '#d32f2f',
  '#0288d1',
  '#6d4c41',
]

interface CategoryPieChartProps {
  data: CategorySpending[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export function CategoryPieChart({
  data,
  loading = false,
  error = false,
  onRetry,
}: CategoryPieChartProps) {
  return (
    <ChartContainer
      title="Spending by Category"
      loading={loading}
      error={error}
      empty={data.length === 0}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ category }) => category}
          >
            {data.map((entry, index) => (
              <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
