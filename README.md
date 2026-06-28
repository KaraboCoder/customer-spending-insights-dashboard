# Customer Spending Insights Dashboard

A customer spending dashboard built with React, TypeScript, and Material UI. It demonstrates feature-based architecture, clear state boundaries, and testable components using local mock data with a South African banking context.

## Overview

The application includes two pages:

- **Login** — authenticated access with form validation
- **Dashboard** — summary cards, filters, charts, global search, and a transactions table with detail drawer

Demo credentials:

- Email: `nomsa.dlamini@example.com`
- Password: `password123`

Mock data uses South African merchants (Checkers, Takealot, Eskom, Vodacom, etc.) and ZAR currency formatting.

## Architecture

The app is organized by feature with a thin data layer:

- `services/` — async fetch functions (React Query boundary)
- `utils/` — pure business logic (filtering, sorting, metrics)
- `constants/` — local mock data
- `features/` — page-level UI and auth state
- `components/` — reusable presentation components

See [ARCHITECTURE.md](./ARCHITECTURE.md) for design decisions and data flow.

## Tech Stack

- React + TypeScript + Vite
- Material UI
- React Router
- TanStack Query (server state)
- Redux Toolkit (auth only)
- React Hook Form + Zod
- Recharts
- Vitest + React Testing Library

## Project Structure

```
src/
├── app/           # store, providers, router
├── components/    # common, charts, dashboard, layout
├── constants/     # mock data
├── features/      # auth, dashboard, transactions
├── hooks/         # React Query and derived state hooks
├── services/      # async data access
├── types/         # TypeScript models
├── utils/         # pure functions
└── tests/         # unit and component tests
```

## State Management

| State | Tool | Examples |
|-------|------|----------|
| Auth session | Redux | user, token, isAuthenticated |
| Transaction data | React Query | `useTransactions`, `useTransactionById` |
| UI filters | Local state | category, merchant, date range, amount, search |

## Running Locally

```bash
yarn install
yarn dev
```

Open `http://localhost:5173` and sign in with the demo credentials.

## Running Docker

```bash
docker build -t spending-dashboard .
docker run -p 8080:80 spending-dashboard
```

Open `http://localhost:8080`.

## Testing

```bash
yarn test        # watch mode
yarn test:run    # single run
yarn test:coverage
```

Tests cover components, hooks, services, utilities, Redux slices, and integration smoke tests.

## Future Improvements

- Replace mock `services/` functions with real API calls
- Persist auth session to `localStorage`
- Add route-based code splitting
- Add E2E tests with Playwright
