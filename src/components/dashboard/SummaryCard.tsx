import type { SvgIconComponent } from '@mui/icons-material'
import { Card, CardContent, Skeleton, Typography } from '@mui/material'
import { formatCurrency } from '@/utils/formatCurrency'

interface SummaryCardProps {
  title: string
  amount: number
  icon: SvgIconComponent
  loading?: boolean
}

export function SummaryCard({
  title,
  amount,
  icon: Icon,
  loading = false,
}: SummaryCardProps) {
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
            {formatCurrency(amount)}
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
