import { useEffect, useId, useRef } from 'react'
import {
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  SwipeableDrawer,
  Typography,
  useMediaQuery,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useTheme } from '@mui/material/styles'
import { LoadingState, ErrorState } from '@/components/common/StateComponents'
import { useTransactionById } from '@/hooks/useTransactionById'
import type { TransactionStatus } from '@/types/transaction'
import { formatCurrency } from '@/utils/formatCurrency'
import { formatDate } from '@/utils/formatDate'

interface TransactionDrawerProps {
  open: boolean
  transactionId: string | null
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

function TransactionDetails({
  titleId,
  onClose,
  transactionId,
}: {
  titleId: string
  onClose: () => void
  transactionId: string
}) {
  const { data, isLoading, isError, refetch } = useTransactionById(transactionId)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (isLoading) {
    return <LoadingState message="Loading transaction details..." />
  }

  if (isError || !data) {
    return (
      <ErrorState
        message="Failed to load transaction details."
        onRetry={() => void refetch()}
      />
    )
  }

  return (
    <Box sx={{ p: 3 }} role="dialog" aria-labelledby={titleId}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography id={titleId} variant="h6">
          Transaction Details
        </Typography>
        <IconButton aria-label="Close transaction details" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider sx={{ mb: 2 }} />

      <DetailRow label="Date" value={formatDate(data.date)} />
      <DetailRow label="Merchant" value={data.merchant} />
      <DetailRow label="Category" value={data.category} />
      <DetailRow label="Amount" value={formatCurrency(data.amount)} />
      <Box sx={{ mb: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Status
        </Typography>
        <Box sx={{ mt: 0.5 }}>
          <Chip
            label={data.status}
            color={getStatusColor(data.status)}
            size="small"
          />
        </Box>
      </Box>
      <DetailRow label="Description" value={data.description} />
      <DetailRow label="Payment Method" value={data.paymentMethod} />
      <DetailRow label="Reference" value={data.reference} />
    </Box>
  )
}

export function TransactionDrawer({
  open,
  transactionId,
  onClose,
}: TransactionDrawerProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  if (!transactionId) {
    return null
  }

  const content = (
    <TransactionDetails
      titleId={titleId}
      onClose={onClose}
      transactionId={transactionId}
    />
  )

  if (isMobile) {
    return (
      <SwipeableDrawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        onOpen={() => {}}
        disableSwipeToOpen
        slotProps={{
          paper: {
            sx: {
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              maxHeight: '85vh',
            },
          },
        }}
      >
        {content}
      </SwipeableDrawer>
    )
  }

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360 }} ref={closeButtonRef}>
        {content}
      </Box>
    </Drawer>
  )
}
