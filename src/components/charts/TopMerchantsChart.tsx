import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartContainer } from '@/components/charts/ChartContainer'
import type { MerchantSpending } from '@/types/dashboard'
import { formatCurrency } from '@/utils/formatCurrency'

interface TopMerchantsChartProps {
  data: MerchantSpending[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
  onMerchantSelect?: (merchant: string) => void
}

function formatTooltip(value: unknown): string {
  return formatCurrency(Number(value ?? 0))
}

export function TopMerchantsChart({
  data,
  loading = false,
  error = false,
  onRetry,
  onMerchantSelect,
}: TopMerchantsChartProps) {
  return (
    <ChartContainer
      title="Top Merchants"
      loading={loading}
      error={error}
      empty={data.length === 0}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ left: 80 }}
          aria-label="Top merchants by spending"
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" tickFormatter={(value) => formatCurrency(Number(value))} />
          <YAxis type="category" dataKey="merchant" width={75} />
          <Tooltip formatter={formatTooltip} />
          <Bar
            dataKey="amount"
            fill="#1976d2"
            name="Total Spent"
            cursor="pointer"
            onClick={(barData) => {
              const merchant = (barData as { merchant?: string }).merchant
              if (merchant && onMerchantSelect) {
                onMerchantSelect(merchant)
              }
            }}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
