# Architecture

This document explains the key architectural decisions in the Customer Spending Insights Dashboard.

## Goals

- Keep the codebase small but production-shaped
- Separate server state from client state
- Make it easy to swap mock data for a real API later
- Write testable, maintainable React code

## Data Flow

```
DashboardPage
  ├── useTransactions()         → React Query → getTransactions() → constants
  ├── useTransactionById()      → React Query → getTransactionById() → constants
  ├── useFilteredTransactions() → filterTransactions() (pure util)
  ├── useDashboard()            → dashboardMetrics() (pure util)
  └── local filter state        → useState in DashboardPage
```

The UI never imports `constants/` directly. Components and hooks depend on `services/` and `utils/` instead.

## Why React Query?

Even with local mock data, transaction fetching uses TanStack Query:

- Loading, success, and error states are handled consistently
- Retry and cache behavior match a real API integration
- Swapping to `fetch('/api/transactions')` only requires changing `services/transactions.ts`

## Redux State

| Slice | Purpose |
|-------|---------|
| `auth` | Login session, routing guards, header user display |

Transaction data is not stored in Redux because it is server state — React Query is the right tool for that job.

Dashboard filters are ephemeral UI state owned by `DashboardPage`. They do not need Redux.

## services/ vs utils/

| Layer | Responsibility | Example |
|-------|----------------|---------|
| `services/` | Async boundary, simulates network delay | `getTransactions()`, `getTransactionById()`, `login()` |
| `utils/` | Pure, synchronous logic | `filterTransactions()`, `dashboardMetrics()` |

This split keeps business rules testable without mocking React or network layers.

## Charts and Filter Synchronisation

Charts and the transaction table share the same filtered dataset:

1. `DashboardPage` holds filter state
2. `useFilteredTransactions` applies `filterTransactions()`
3. `useDashboard` computes metrics from filtered transactions
4. Chart interactions (pie legend, merchant bar click) update filter state

Global search in the header updates `filters.globalSearch` and matches merchant, category, reference, and description.

## Swapping Mock Data for an API

1. Update `services/transactions.ts`:

```ts
export async function getTransactions(): Promise<Transaction[]> {
  const response = await fetch('/api/transactions')
  if (!response.ok) throw new Error('Failed to fetch transactions')
  return response.json()
}
```

2. No changes needed in `useTransactions`, `DashboardPage`, or chart/table components.

## Error Handling

- Shared `LoadingState`, `ErrorState`, and `EmptyState` in `components/common/StateComponents.tsx`
- Route-level `ErrorBoundary` in `main.tsx` catches unexpected render errors
- React Query retry (2 attempts with exponential backoff) in `providers.tsx`

## Testing Strategy

| Layer | What we test |
|-------|--------------|
| Components | Rendering, interaction, loading states |
| Hooks | Query integration and derived metrics |
| Services | Async success and failure paths |
| Utils | Filtering, sorting, calculations |
| Redux | `authSlice` behavior |
| Integration | `DashboardPage` smoke test with mocked services |

## Folder Conventions

- `features/` — route-level screens and feature-specific logic (auth, drawers)
- `components/` — reusable UI grouped by domain (dashboard, charts, layout)
- `hooks/` — shared React hooks
- `tests/` — mirrors production structure for discoverability
