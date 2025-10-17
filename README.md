# Order Monorepo

This repository contains a simple full-stack application for managing orders.  
It includes:

- **Backend**: NestJS API
- **Frontend**: Next.js app with React
- **Shared**: Shared types and enums (`Order`, `OrderType`, etc.)

---

## Prerequisites

- Node.js >= 20
- npm
- Optional: VSCode + recommended extensions

---

## Setup

Clone the repo:

```bash
git clone <repo-url>
cd challenge-woitasen
```

## Install dependencies for all workspaces:

```bash
npm install
```

# Running the application

You can run both frontend and backend concurrently:

```bash
npm run build
npm run dev
```

This will start:

- Backend: http://localhost:3001 (NestJS API)
- Frontend: http://localhost:3000 (Next.js app)

Alternatively, you can run each workspace individually:

```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

# Backend

- Located in backend/
- NestJS app with TypeScript
- API endpoints are available at /orders
- Example of fetching orders: GET /orders?page=1&page_size=5&status=pending

# Frontend

- Located in frontend/
- Next.js 15+ with App Router
- Uses ShadCN UI components
- Pages:
  _ /: Order list with pagination and filters
  _ /[id]: Order detail page

# Shared

- Located in shared/
- Contains TypeScript types,
