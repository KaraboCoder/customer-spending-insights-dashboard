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
  ├── useTransactions()        → React Query → getTransactions() → constants
  ├── useFilteredTransactions() → filterTransactions() (pure util)
  ├── useDashboard()           → dashboardMetrics() (pure util)
  └── local filter state       → useState in DashboardPage
```

The UI never imports `constants/` directly. Components and hooks depend on `services/` and `utils/` instead.

## Why React Query?

Even with local mock data, transaction fetching uses TanStack Query:

- Loading, success, and error states are handled consistently
- Retry and cache behavior match a real API integration
- Swapping to `fetch('/api/transactions')` only requires changing `services/transactions.ts`

## Why Redux for Auth Only?

Authentication is global client state that affects routing and the app header. Redux Toolkit keeps this explicit and easy to test.

Transaction data is not stored in Redux because it is server state — React Query is the right tool for that job.

Dashboard filters are ephemeral UI state owned by `DashboardPage`. They do not need Redux.

## services/ vs utils/

| Layer | Responsibility | Example |
|-------|----------------|---------|
| `services/` | Async boundary, simulates network delay | `getTransactions()`, `login()` |
| `utils/` | Pure, synchronous logic | `filterTransactions()`, `dashboardMetrics()` |

This split keeps business rules testable without mocking React or network layers.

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

## SOLID Where It Helps

This project avoids over-engineering, but applies useful principles pragmatically:

- **Single Responsibility** — `DashboardPage` composes children; filtering and metrics live in utils
- **Open/Closed** — new sort fields are added to `sortTransactions()` without touching table UI
- **Dependency Inversion** — hooks depend on `services/`, not `constants/`

## Error States

Shared components in `components/common/StateComponents.tsx` provide:

- `LoadingState`
- `ErrorState` with optional retry via `queryClient.invalidateQueries`
- `EmptyState` for zero filter results

## Testing Strategy

| Layer | What we test |
|-------|--------------|
| Components | Rendering, interaction, loading states |
| Hooks | Query integration and derived metrics |
| Services | Async success and failure paths |
| Utils | Filtering, sorting, calculations |
| Redux | `authSlice` login/logout behavior |

## Folder Conventions

- `features/` — route-level screens and feature-specific logic (auth slice, drawers)
- `components/` — reusable UI grouped by domain (dashboard, charts, layout)
- `hooks/` — shared React hooks
- `tests/` — mirrors production structure for discoverability
