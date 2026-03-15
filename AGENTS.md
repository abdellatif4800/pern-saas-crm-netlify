# Agent Guidelines for PERN SaaS CRM

This document provides guidelines for agentic coding agents working on this repository.

## Project Structure

```
pern-saas-crm/
├── apps/
│   ├── crm-api/          # Express API server
│   └── crm-web/          # React Router v7 web app
├── packages/
│   ├── api-configs/      # Shared API config (Prisma, better-auth)
│   ├── api-features/     # Shared API features
│   ├── common/           # Shared types and utilities
│   ├── eslint-config/    # ESLint configuration
│   ├── styling/          # CSS/Tailwind utilities
│   ├── typescript-config/# TypeScript configuration
│   └── ui/               # Shared UI components
├── package.json          # Root workspace config (pnpm)
└── turbo.json            # Turborepo config
```

## Build Commands

### Root Commands (via Turbo)

```bash
# Build all packages and apps
pnpm build

# Run all apps in development mode
pnpm dev

# Lint all packages
pnpm lint

# Format all files with Prettier
pnpm format
```

### API (crm-api)

```bash
cd apps/crm-api
pnpm dev         # Start dev server with tsx watch
```

### Web (crm-web)

```bash
cd apps/crm-web
pnpm dev         # Start React Router dev server
pnpm build       # Production build
pnpm start       # Run production server
pnpm typecheck   # Run TypeScript type checking
```

### Single Test Commands

**Note: No test framework is currently configured.** To add tests:

```bash
# Install Vitest (recommended for this stack)
pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom

# Run single test file
pnpm vitest run src/components/__tests__/Button.test.tsx

# Run tests in watch mode
pnpm vitest

# Run single test
pnpm vitest run --reporter=verbose src/utils/helpers.test.ts
```

## Code Style Guidelines

### TypeScript

- **Strict mode is enabled** - do not disable strict checks
- Use explicit return types for exported functions
- Use `unknown` instead of `any`, prefer type guards
- Use `import type { }` for type-only imports (verbatimModuleSyntax)

```typescript
// Good
import type { Request, Response } from "express";
import { type User, type Lead } from "@repo/common";

// Avoid
import { Request, Response } from "express";
import { User } from "@repo/common";
```

### Naming Conventions

- **Components**: PascalCase (e.g., `LeadsList`, `UserAvatar`)
- **Files**: kebab-case for non-components (e.g., `auth-helper.ts`), PascalCase for components (e.g., `Button.tsx`)
- **Functions**: camelCase (e.g., `formatDate`, `getUserById`)
- **Interfaces/Types**: PascalCase with descriptive names (e.g., `CreateLeadInput`)
- **Constants**: UPPER_SNAKE_CASE for compile-time constants, camelCase for objects

### React/React Router Patterns

- Use React Router v7 conventions with `+types/filename` for type generation
- Use functional components with TypeScript generics when needed
- Use named exports for route components
- Prefer composition over inheritance

```typescript
// Route component pattern
export default function LeadsList() {
  const { leadId } = useParams();
  const loaderData = useLoaderData<typeof loader>();
  // ...
}

// Action for mutations
export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  // ...
}
```

### Imports Organization

Order imports as:

1. Node built-ins (path, fs, etc.)
2. External packages (express, react-router, etc.)
3. Workspace packages (@repo/\*)
4. Relative imports (./, ../)
5. Type imports (import type {})

```typescript
// Node
import path from "path";

// External
import express, { type Request, type Response } from "express";
import { useLoaderData } from "react-router";

// Workspace
import { auth } from "@repo/api-configs";
import type { Lead, CreateLeadInput } from "@repo/common";

// Relative
import { LeadForm } from "./components/LeadForm";
import styles from "./leads.module.css";
```

### Error Handling

- Use try/catch with async/await, return appropriate HTTP errors
- Use descriptive error messages
- Log errors appropriately (console.log for dev, proper logger in production)

```typescript
// API route error handling
app.get("/api/leads", async (req, res) => {
  try {
    const leads = await prisma.lead.findMany();
    return res.json(leads);
  } catch (error) {
    console.error("Failed to fetch leads:", error);
    return res.status(500).json({ error: "Failed to fetch leads" });
  }
});
```

### CSS/Styling

- Use Tailwind CSS v4 with CSS custom properties
- Use theme variables from `@repo/styling` package
- Avoid inline styles; use utility classes
- Use semantic class names for complex components

```typescript
// Using theme variables
<div className="bg-[var(--lagoon)] text-[var(--sea-ink)]">
  <button className="hover:bg-[var(--lagoon-deep)]">Click</button>
</div>
```

### Database/Prisma

- Use Prisma generated types from `@repo/api-configs`
- Follow Prisma naming conventions (CamelCase for models, snake_case for fields)
- Use transactions for multi-table operations

### Authentication

- Use better-auth from `@repo/api-configs`
- Use `fromNodeHeaders` and `toNodeHandler` for Express integration

### ESLint & Prettier

- ESLint extends `@repo/eslint-config`
- Run `pnpm lint` before committing
- Run `pnpm format` to auto-format code
- Prettier is configured to format `.ts`, `.tsx`, `.md` files

### General Best Practices

- Use descriptive variable and function names
- Keep functions small and focused (single responsibility)
- Comment complex business logic, not implementation
- Use early returns to reduce nesting
- Avoid null/undefined: use optional chaining and nullish coalescing

```typescript
// Good
const userName = user?.profile?.name ?? "Anonymous";
const lead = leads.find((l) => l.id === leadId);
if (!lead) return notFound();

// Avoid
if (user && user.profile && user.profile.name) {
  // ...
}
```

## Common Patterns

### Workspace Package Usage

Reference packages with `workspace:*` protocol:

```json
"@repo/api-configs": "workspace:*",
"@repo/common": "workspace:*"
```

### Environment Variables

- Use `.env` files for local development
- Never commit secrets to repository
- Use `dotenv/config` in API server entry point

### API Routes Structure

```typescript
// Express route pattern
app.get("/api/resource", async (req, res) => {
  // auth check
  // validation
  // business logic
  // response
});
```

## Key Dependencies

- **Runtime**: Node.js, Express, React 19, React Router v7
- **Database**: Prisma with PostgreSQL
- **Auth**: better-auth
- **Styling**: Tailwind CSS v4, CSS custom properties
- **Icons**: lucide-react
- **Build**: Turbo, Vite, tsx
