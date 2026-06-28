import { Chip, TableCell, TableRow } from '@mui/material'
import type { Transaction, TransactionStatus } from '@/types/transaction'
import { formatCurrency } from '@/utils/formatCurrency'
import { formatDate } from '@/utils/formatDate'

interface TransactionRowProps {
  transaction: Transaction
  onClick: (transaction: Transaction) => void
}

function getStatusColor(
  status: TransactionStatus,
): 'success' | 'warning' | 'error' {
  if (status === 'completed') return 'success'
  if (status === 'pending') return 'warning'
  return 'error'
}

export function TransactionRow({ transaction, onClick }: TransactionRowProps) {
  return (
    <TableRow
      hover
      sx={{ cursor: 'pointer' }}
      onClick={() => onClick(transaction)}
    >
      <TableCell>{formatDate(transaction.date)}</TableCell>
      <TableCell>{transaction.merchant}</TableCell>
      <TableCell>{transaction.category}</TableCell>
      <TableCell>{formatCurrency(transaction.amount)}</TableCell>
      <TableCell>
        <Chip
          label={transaction.status}
          color={getStatusColor(transaction.status)}
          size="small"
        />
      </TableCell>
    </TableRow>
  )
}
