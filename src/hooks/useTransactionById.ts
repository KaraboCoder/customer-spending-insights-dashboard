import { useQuery } from '@tanstack/react-query'
import { getTransactionById } from '@/services/transactions'

export function useTransactionById(id: string | null) {
  return useQuery({
    queryKey: ['transaction', id],
    queryFn: () => getTransactionById(id!),
    enabled: Boolean(id),
  })
}
