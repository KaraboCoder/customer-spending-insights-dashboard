import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material'
import { useMemo, useState } from 'react'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/common/StateComponents'
import { TransactionRow } from '@/components/dashboard/TransactionRow'
import type { Transaction } from '@/types/transaction'
import {
  sortTransactions,
  type SortDirection,
  type SortField,
} from '@/utils/sortTransactions'

interface TransactionsTableProps {
  transactions: Transaction[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
  onRowClick: (transaction: Transaction) => void
}

export function TransactionsTable({
  transactions,
  loading = false,
  error = false,
  onRetry,
  onRowClick,
}: TransactionsTableProps) {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

  const sortedTransactions = useMemo(
    () => sortTransactions(transactions, sortField, sortDirection),
    [transactions, sortField, sortDirection],
  )

  const paginatedTransactions = useMemo(() => {
    const start = page * rowsPerPage
    return sortedTransactions.slice(start, start + rowsPerPage)
  }, [sortedTransactions, page, rowsPerPage])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
      return
    }

    setSortField(field)
    setSortDirection('asc')
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Transactions
      </Typography>

      {loading && <LoadingState message="Loading transactions..." />}
      {!loading && error && (
        <ErrorState message="Unable to load transactions." onRetry={onRetry} />
      )}
      {!loading && !error && transactions.length === 0 && (
        <EmptyState message="No transactions match your filters." />
      )}

      {!loading && !error && transactions.length > 0 && (
        <Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell scope="col" sortDirection={sortField === 'date' ? sortDirection : false}>
                    <TableSortLabel
                      active={sortField === 'date'}
                      direction={sortField === 'date' ? sortDirection : 'asc'}
                      onClick={() => handleSort('date')}
                    >
                      Date
                    </TableSortLabel>
                  </TableCell>
                  <TableCell scope="col" sortDirection={sortField === 'merchant' ? sortDirection : false}>
                    <TableSortLabel
                      active={sortField === 'merchant'}
                      direction={sortField === 'merchant' ? sortDirection : 'asc'}
                      onClick={() => handleSort('merchant')}
                    >
                      Merchant
                    </TableSortLabel>
                  </TableCell>
                  <TableCell scope="col">Category</TableCell>
                  <TableCell scope="col" sortDirection={sortField === 'amount' ? sortDirection : false}>
                    <TableSortLabel
                      active={sortField === 'amount'}
                      direction={sortField === 'amount' ? sortDirection : 'asc'}
                      onClick={() => handleSort('amount')}
                    >
                      Amount
                    </TableSortLabel>
                  </TableCell>
                  <TableCell scope="col">Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTransactions.map((transaction) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    onClick={onRowClick}
                  />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={sortedTransactions.length}
            page={page}
            onPageChange={(_, nextPage) => setPage(nextPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(Number(event.target.value))
              setPage(0)
            }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Box>
      )}
    </Paper>
  )
}
