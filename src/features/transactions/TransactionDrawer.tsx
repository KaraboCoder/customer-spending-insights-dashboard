import {
  Box,
  Chip,
  Divider,
  Drawer,
  Typography,
} from '@mui/material'
import type { Transaction, TransactionStatus } from '@/types/transaction'
import { formatCurrency } from '@/utils/formatCurrency'
import { formatDate } from '@/utils/formatDate'

interface TransactionDrawerProps {
  open: boolean
  transaction: Transaction | null
  onClose: () => void
}

function getStatusColor(
  status: TransactionStatus,
): 'success' | 'warning' | 'error' {
  if (status === 'completed') return 'success'
  if (status === 'pending') return 'warning'
  return 'error'
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body1">{value}</Typography>
    </Box>
  )
}

export function TransactionDrawer({
  open,
  transaction,
  onClose,
}: TransactionDrawerProps) {
  if (!transaction) {
    return null
  }

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Transaction Details
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <DetailRow label="Date" value={formatDate(transaction.date)} />
        <DetailRow label="Merchant" value={transaction.merchant} />
        <DetailRow label="Category" value={transaction.category} />
        <DetailRow label="Amount" value={formatCurrency(transaction.amount)} />
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" color="text.secondary">
            Status
          </Typography>
          <Box sx={{ mt: 0.5 }}>
            <Chip
              label={transaction.status}
              color={getStatusColor(transaction.status)}
              size="small"
            />
          </Box>
        </Box>
        <DetailRow label="Description" value={transaction.description} />
        <DetailRow label="Payment Method" value={transaction.paymentMethod} />
        <DetailRow label="Reference" value={transaction.reference} />
      </Box>
    </Drawer>
  )
}
