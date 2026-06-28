import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material'
import type { SelectChangeEvent } from '@mui/material'
import { CATEGORIES } from '@/constants/dashboard'
import type { TransactionFilters } from '@/types/dashboard'
import type { TransactionCategory } from '@/types/transaction'

interface FiltersProps {
  filters: TransactionFilters
  onChange: (filters: TransactionFilters) => void
}

export function Filters({ filters, onChange }: FiltersProps) {
  const handleCategoryChange = (event: SelectChangeEvent) => {
    onChange({
      ...filters,
      category: event.target.value as TransactionCategory | 'all',
    })
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
        }}
      >
        <FormControl fullWidth>
          <InputLabel id="category-filter-label">Category</InputLabel>
          <Select
            labelId="category-filter-label"
            label="Category"
            value={filters.category}
            onChange={handleCategoryChange}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {CATEGORIES.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label="Search Merchant"
          value={filters.merchantSearch}
          onChange={(event) =>
            onChange({ ...filters, merchantSearch: event.target.value })
          }
          fullWidth
        />

        <TextField
          label="Start Date"
          type="date"
          value={filters.startDate}
          onChange={(event) =>
            onChange({ ...filters, startDate: event.target.value })
          }
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />

        <TextField
          label="End Date"
          type="date"
          value={filters.endDate}
          onChange={(event) =>
            onChange({ ...filters, endDate: event.target.value })
          }
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />
      </Box>
    </Paper>
  )
}
