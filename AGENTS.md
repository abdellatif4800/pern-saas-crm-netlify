# AGENTS.md

## Commands

### Package Manager

Always use `pnpm` (v9.15.4+). Never use npm or yarn.

### Root Commands

```bash
pnpm install          # Install all dependencies
pnpm dev              # Start all apps in dev mode (Turborepo)
pnpm build            # Build all apps
pnpm lint             # Lint all packages
pnpm format           # Format with Prettier
```

### App-Specific Commands

```bash
# Frontend (apps/crm-web)
pnpm --filter @app/crm-web dev          # Start frontend dev server
pnpm --filter @app/crm-web build        # Build frontend
pnpm --filter @app/crm-web typecheck    # Run TypeScript check

# Backend (apps/crm-api)
pnpm --filter @app/crm-api dev          # Start API with hot reload (tsx watch)

# Database (packages/api-configs)
pnpm --filter @repo/api-configs db-migrate-dev   # Run Prisma migrations
pnpm --filter @repo/api-configs db-generate      # Generate Prisma client
```

### Testing

No automated test framework is configured. Use `httpTest/` directory with REST Client `.http` files for manual API testing.

## Code Style

### Imports

- ES modules only: `import { X } from "..."`
- Use `import type { ... }` for type-only imports (verbatimModuleSyntax is true in crm-web)
- Workspace packages: `@repo/*` aliases (e.g., `@repo/api-configs`, `@repo/api-features`)
- Frontend app imports: `~/*` alias for `./app/*` (e.g., `~/store/useContactsStore`)
- Group imports: third-party → workspace → relative, each group separated by blank line

### Formatting

- 2-space indentation
- Double quotes for strings
- Semicolons: be consistent within each file; prefer using them
- Trailing commas in multi-line structures
- Run `pnpm format` before committing

### TypeScript

- `strict: true` across all packages
- `strictNullChecks: true` everywhere
- `noUnusedLocals` and `noUnusedParameters` enforced in crm-web
- Use explicit interfaces for component props, Zustand stores, and class definitions
- Re-export Prisma types from `@repo/api-configs` rather than importing from `@prisma/client` directly
- React Router v7 typed routes: `import type { Route } from "./+types/<route>"`

### Naming Conventions

- **Components**: PascalCase (`ContactModal`, `DealStage`)
- **Files - React routes**: camelCase (`contacts.tsx`, `mainLayout.tsx`)
- **Files - Backend**: kebab-case with domain prefix (`contacts.controller.ts`, `contacts.services.ts`)
- **Files - Zustand stores**: camelCase with `use` prefix (`useContactsStore.ts`)
- **Variables/Functions**: camelCase
- **Classes**: PascalCase (`ContactsController`, `ContactsService`)
- **Interfaces/Types**: PascalCase

### Error Handling

- **Backend**: Every controller method must have try/catch. Log with `console.error`. Return `res.status(500).json({ error: "..." })` on failure. Check for null after service calls and return 404.
- **Frontend**: Use React Router `ErrorBoundary` in `root.tsx`. Throw `Error` for unknown cases in switch statements.
- No centralized error middleware yet.

## Architecture

### Monorepo Structure (Turborepo)

- `apps/crm-web/` — React Router v7 + Vite frontend
- `apps/crm-api/` — Express.js backend
- `packages/api-configs/` — Prisma, Better Auth, Twilio configs
- `packages/api-features/` — Controllers and Services (business logic)
- `packages/common/` — Shared TypeScript types
- `packages/ui/` — Shared React components
- `packages/eslint-config/` — Shared ESLint config
- `packages/typescript-config/` — Shared TS configs
- `packages/styling/` — Shared CSS (Tailwind theme)

### Backend Patterns

- Controller/Service architecture with constructor injection
- Each domain (contacts, deals, employees) has its own controller and service class
- Express v5 with Router-based route organization
- Prisma ORM with PostgreSQL, Better Auth for authentication

### Frontend Patterns

- React Router v7 with file-system routing (`routes.ts`)
- SSR enabled
- Data loading via `loader` functions with `useLoaderData`
- Mutations via `action` functions with `useFetcher`
- Zustand for state management
- Tailwind CSS v4 with CSS custom properties for theming
- `@dnd-kit/react` for drag-and-drop, `lucide-react` for icons

### Styling

- Tailwind CSS v4 with `@import "tailwindcss"` syntax
- Dark/light themes via `data-theme` attribute and CSS custom properties
- Custom utility classes defined in `packages/styling/globals.css`
- Fonts: Fraunces (display), Manrope (body)

## Environment & Config

### Environment Variables

- `DATABASE_URL` — PostgreSQL connection string
- `VITE_API_URL` — Frontend API base URL
- `PORT` — Backend server port (default: 8000)
- `TWILIO_*` — Twilio credentials for voice integration

### Auth Flow

- Better Auth at `http://localhost:8000` (API)
- Cookie-based sessions (`better-auth` prefix, sameSite: `lax`)
- Frontend passes cookies via `fetch` calls in loader/action functions
- Auth middleware checks `/api/me` endpoint for session validation

### Database

- PostgreSQL with Prisma ORM v7
- Split schema files in `packages/api-configs/prisma/schema/`
- Generated client output: `prisma/generated/prisma`
- Query logging enabled for all levels

## Key Notes

- No `.cursor/rules/`, `.cursorrules`, or `.github/copilot-instructions.md` exist
- `GEMINI.md` in root contains additional architectural details
- Manual API tests live in `httpTest/` using REST Client `.http` format
- Docker config exists only for `apps/crm-web/`
