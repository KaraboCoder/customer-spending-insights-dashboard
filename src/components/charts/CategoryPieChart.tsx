import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { ChartContainer } from '@/components/charts/ChartContainer'
import type { CategorySpending } from '@/types/dashboard'
import type { TransactionCategory } from '@/types/transaction'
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
  onCategorySelect?: (category: TransactionCategory) => void
}

function formatTooltip(value: unknown): string {
  return formatCurrency(Number(value ?? 0))
}

export function CategoryPieChart({
  data,
  loading = false,
  error = false,
  onRetry,
  onCategorySelect,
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
        <PieChart aria-label="Spending breakdown by category">
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ category }) => category}
            onClick={(_, index) => {
              const category = data[index]?.category
              if (category && onCategorySelect) {
                onCategorySelect(category)
              }
            }}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.category}
                fill={COLORS[index % COLORS.length]}
                cursor={onCategorySelect ? 'pointer' : 'default'}
              />
            ))}
          </Pie>
          <Tooltip formatter={formatTooltip} />
          <Legend
            onClick={(entry) => {
              const category = entry.value as TransactionCategory
              if (onCategorySelect) {
                onCategorySelect(category)
              }
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
