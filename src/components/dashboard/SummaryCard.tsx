import type { SvgIconComponent } from '@mui/icons-material'
import { Card, CardContent, Skeleton, Typography } from '@mui/material'
import { formatCurrency } from '@/utils/formatCurrency'

interface SummaryCardProps {
  title: string
  amount?: number
  count?: number
  icon: SvgIconComponent
  loading?: boolean
  formatAsCurrency?: boolean
}

export function SummaryCard({
  title,
  amount,
  count,
  icon: Icon,
  loading = false,
  formatAsCurrency = true,
}: SummaryCardProps) {
  const displayValue =
    count !== undefined
      ? String(count)
      : formatAsCurrency
        ? formatCurrency(amount ?? 0)
        : String(amount ?? 0)

  return (
    <Card>
      <CardContent>
        <Icon color="primary" sx={{ mb: 1 }} />
        <Typography color="text.secondary" variant="body2" gutterBottom>
          {title}
        </Typography>
        {loading ? (
          <Skeleton width="60%" height={40} />
        ) : (
          <Typography variant="h5" component="p">
            {displayValue}
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
