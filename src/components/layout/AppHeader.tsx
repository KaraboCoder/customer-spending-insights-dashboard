import { useEffect, useMemo, useState } from 'react'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import LogoutIcon from '@mui/icons-material/Logout'
import SearchIcon from '@mui/icons-material/Search'
import {
  AppBar,
  Box,
  Button,
  InputAdornment,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { logout } from '@/features/auth/authSlice'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppStore'

interface AppHeaderProps {
  globalSearch?: string
  onGlobalSearchChange?: (value: string) => void
}

export function AppHeader({
  globalSearch = '',
  onGlobalSearchChange,
}: AppHeaderProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)
  const [searchInput, setSearchInput] = useState(globalSearch)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onGlobalSearchChange?.(searchInput)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [searchInput, onGlobalSearchChange])

  const searchLabel = useMemo(() => {
    if (!searchInput.trim()) return ''
    return `Searching for ${searchInput}`
  }, [searchInput])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 180 }}>
          <AccountBalanceWalletIcon color="primary" />
          <Typography variant="h6" component="div">
            Spending Insights
          </Typography>
        </Box>

        {onGlobalSearchChange && (
          <Box sx={{ flex: 1, maxWidth: 480, display: { xs: 'none', sm: 'block' } }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search merchants, categories, references..."
              aria-label="Search transactions"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" aria-hidden />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <span className="visually-hidden" aria-live="polite">
              {searchLabel}
            </span>
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' } }}>
            {user?.name ?? 'User'}
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
