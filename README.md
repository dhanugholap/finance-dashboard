# Finance Dashboard

A clean and interactive finance dashboard built with React, Tailwind CSS, and Recharts.

## Features

- **Dashboard Overview** – Summary cards (Balance, Income, Expenses) with area and pie charts
- **Transactions** – Full list with search, filter by type/category, sort, and CSV export
- **Role-Based UI** – Switch between Viewer (read-only) and Admin (add/edit/delete) via dropdown
- **Insights** – Top spending category, monthly comparison chart, savings rate, and observations
- **Dark Mode** – Toggle between light and dark themes
- **Data Persistence** – All data saved to localStorage

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Recharts (charts)
- Lucide React (icons)
- Context API (state management)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
  components/
    Dashboard/     # SummaryCards, Charts
    Transactions/  # TransactionList, TransactionModal
    Insights/      # Insights page
    Layout/        # Navbar
  context/         # AppContext (global state)
  data/            # mockData.js
```

## Role Behavior

| Feature         | Viewer | Admin |
|----------------|--------|-------|
| View data       | ✅     | ✅    |
| Add transaction | ❌     | ✅    |
| Edit transaction| ❌     | ✅    |
| Delete          | ❌     | ✅    |

Switch roles using the dropdown in the top navbar.
