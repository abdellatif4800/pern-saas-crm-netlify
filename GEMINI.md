Here is the architectural blueprint transitioned to a dedicated **PERN Stack** (PostgreSQL, Express.js, React, Node.js). This updates the deployment and runtime models from a serverless approach to a robust, long-running Node.js architecture.

---

## 🚀 MVP SaaS Sales CRM: PERN Stack Architectural Blueprint

This document outlines the technical architecture for a high-performance Sales CRM MVP, utilizing a monorepo strategy to integrate a type-safe React frontend, a dedicated Node.js/Express.js backend, and a standard PostgreSQL relational database.

---

## 🛠 Tech Stack Overview (PERN)

| Layer                      | Technology                                                              |
| -------------------------- | ----------------------------------------------------------------------- |
| **Monorepo Orchestration** | [Turborepo](https://turbo.build/) (pnpm workspaces)                     |
| **Frontend (R)**           | [React](https://react.dev/) + [Vite](https://vitejs.dev/)               |
| **Routing (Client)**       | [React Router v7](https://reactrouter.com/) (Data routers, type-safe)   |
| **Backend (E & N)**        | [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/)   |
| **Authentication**         | [Better Auth](https://better-auth.com/) (Comprehensive, type-safe auth) |
| **ORM**                    | [Prisma](https://www.prisma.io/)                                        |
| **Database (P)**           | [PostgreSQL](https://www.postgresql.org/) (Standard relational setup)   |
| **Deployment**             | [Render](https://render.com/) or [Railway](https://railway.app/)        |

---

## 📂 Monorepo Structure (`/apps` & `/packages`)

The workspace is bifurcated to ensure a single source of truth while maintaining independent deployment pipelines.

### 📱 Applications (`/apps`)

- **`crm-web`**: The React-based SaaS interface. Features include Kanban pipelines, lead tables, and management dashboards. Deployed as a static site.
- **`crm-api`**: The Node.js/Express.js backend. A continuously running server instance handling business logic, Better Auth sessions, and maintaining a persistent connection pool to the database.

### 📦 Shared Packages (`/packages`)

- **`db`**: Houses `schema.prisma`, migrations, and the instantiated Prisma Client.
- **`ui`**: Proprietary React design system (Buttons, Modals, Data Tables).
- **`types`**: Shared TypeScript interfaces and DTOs. **Crucial for end-to-end type safety** between API responses and Frontend consumption.

---

## 🗺 Frontend Routing (React Router v7)

Using React Router v7 leverages the latest data-loading patterns, actions, and nested routing capabilities for optimal performance and parallel data fetching.

| Path                    | URL      | Responsibility                                       |
| ----------------------- | -------- | ---------------------------------------------------- |
| `app/root.tsx`          | N/A      | Global layout, Auth boundary, Sidebar navigation.    |
| `app/routes/_index.tsx` | `/`      | KPI Dashboard & Revenue Forecasts.                   |
| `app/routes/leads.tsx`  | `/leads` | Filterable lead management table.                    |
| `app/routes/deals.tsx`  | `/deals` | **Kanban Pipeline** with drag-and-drop.              |
| `app/routes/tasks.tsx`  | `/tasks` | Actionable user todo list (Calls/Emails/Follow-ups). |

---

## 🛡 Roles, Permissions & Workflows

A strict Role-Based Access Control (RBAC) system dictates how data is accessed and mutated.

### User Roles

- **Admin (Sales Manager/Director):** Full system oversight.
- **Employee (Sales Representative):** Focused execution on assigned accounts.

### Data Ownership & Actions

| Entity    | Action     | Employee (Rep) Capability                           | Admin (Manager) Capability                             |
| --------- | ---------- | --------------------------------------------------- | ------------------------------------------------------ |
| **Leads** | **Create** | Can create new leads (auto-assigned to themselves). | Can create and assign leads to any employee.           |
|           | **View**   | Only sees leads explicitly assigned to them.        | Sees **all** leads across the entire company.          |
|           | **Manage** | Can update status, add notes, and convert to Deals. | Can bulk-reassign, delete, or export all leads.        |
| **Deals** | **Create** | Can create deals from their own leads.              | Can create deals and assign them to specific reps.     |
|           | **View**   | Only sees deals in their own pipeline.              | Sees a consolidated pipeline of **all** company deals. |
|           | **Manage** | Can drag-and-drop stages, update values, and close. | Can override deal stages, adjust quotas, and delete.   |

---

## ✅ Tasks Page Architecture

The Tasks page is the daily operational hub for the sales team, tracking follow-ups, calls, and emails.

### Page Sections

1. **Overdue:** High-priority, missed tasks highlighted in red.
2. **Today:** The primary focus area for the current work day.
3. **Upcoming:** Scheduled tasks for the next 7-14 days.
4. **Completed:** A historical log of finished activities.

### View Discrepancies by Role

- **Employee View:**
- Clean, focused list of _only_ their assigned tasks.
- Quick-action buttons: "Mark Done", "Reschedule", "Add Note".
- Direct links to the associated Lead or Deal.

- **Admin View:**
- A "Team Switcher" dropdown at the top of the page.
- Ability to view the task list aggregated for the whole team, or filtered by an individual rep.
- Analytics overview: "Tasks completed today by team" vs. "Overdue tasks by rep".
- Ability to reassign overdue tasks to a different employee to balance workload.

---

## ⚡ Backend API Topology (Node.js/Express.js)

The backend is organized into modular Express routers and secured by Better Auth middleware. Since it runs as a dedicated Node server, it handles WebSockets or long-running tasks much easier than a serverless setup.

### API Route Map

- **`POST /api/auth/*`**: Better Auth endpoints (login, logout, session validation, password reset).
- **`GET /api/v1/leads`**: Paginated queries (automatically scoped by the requester's Role ID).
- **`PATCH /api/v1/deals/:id/stage`**: Mutates the pipeline state machine.
- **`POST /api/v1/tasks/:id/complete`**: Resolves operational workflow items.

---

## 🗄 Database Schema (PostgreSQL + Prisma)

Using standard PostgreSQL allows for deep relational queries and robust connection handling via Prisma's native engine.

### Core Models

- **User**: Includes `role` enum (`ADMIN`, `EMPLOYEE`) and Better Auth credentials.
- **Company**: B2B corporate entities (The "Account" level).
- **Lead**: Unqualified prospective entry points, linked to an `assignedTo` User.
- **Deal**: Forecasted opportunities with associated `value` and `stage`.
- **Task**: Operational items linked to a User, and optionally to a Lead or Deal. Includes `dueDate` and `status` (`PENDING`, `COMPLETED`).
- **Activity**: Immutable ledger of calls, emails, and notes.

---

Would you like me to outline the specific `schema.prisma` models for the RBAC implementation between Users, Leads, and Deals?
