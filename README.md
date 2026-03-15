# SaaS CRM

A multi-tenant CRM application built with React, Express, and Prisma.

## Tech Stack

- **Frontend**: React 19, TanStack Router, TanStack Query, Tailwind CSS v4
- **Backend**: Express 5, Prisma (PostgreSQL via Neon)
- **Package Manager**: pnpm
- **Monorepo**: Turborepo

## Project Structure

```
apps/
├── api/                  # Express API server (port 3000)
├── tenant-unified-app/   # Main tenant CRM app (port 3001)
└── admin-control-plane/  # Admin control panel (port 3000)

packages/
├── ui/                   # Shared UI components
├── styling/              # Tailwind theme & CSS variables
├── db-config/            # Prisma client & configuration
├── eslint-config/        # ESLint configuration
└── typescript-config/    # TypeScript configuration
```

## Getting Started

### Prerequisites

- pnpm installed

### Installation

```bash
pnpm install
```

### Development

```bash
# Run all apps in development mode
pnpm run dev

# Run individual apps
cd apps/api && pnpm run dev          # API server (port 3000)
cd apps/tenant-unified-app && pnpm run dev  # Tenant app (port 3001)
cd apps/admin-control-plane && pnpm run dev # Admin app (port 3000)
```

### Build

```bash
# Build all packages/apps
pnpm run build
```

### Linting & Formatting

```bash
pnpm run lint      # Lint all packages/apps
pnpm run format    # Format all code
```

## Features

### Tenant App (tenant-unified-app)

- Lead management
- Deal tracking
- Team management
- Pipeline visualization
- Billing

### Admin Control Plane (admin-control-plane)

- Multi-tenant management
- Tenant settings
- Infrastructure overview

### API

- RESTful endpoints for leads and deals
- Role-based access control (ADMIN/EMPLOYEE)
- Multi-tenant data isolation

## Environment Variables

Create `.env` files in each app directory as needed. The API uses `PORT` (default 3000).
