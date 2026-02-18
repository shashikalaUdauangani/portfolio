# Overview

This is a personal portfolio website for **Shashikala Udayangani**, a Junior Software Developer from Colombo, Sri Lanka. It's a single-page application that showcases her CV, projects, experience, education, and provides a contact form. The site features dark mode support, smooth animations, and a modern minimal design with a blue (#3B82F6) primary color and purple accents.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend (client/)
- **Framework**: React 18+ with TypeScript, bundled via Vite
- **Routing**: Uses `wouter` for client-side routing (single page app with a Home route and 404 fallback)
- **Smooth scrolling**: Uses `react-scroll` for in-page section navigation (Home, About, Experience, Projects, Education, Contact)
- **Styling**: Tailwind CSS with CSS custom properties for theming (light/dark mode via class toggling on `<html>`)
- **UI Components**: shadcn/ui component library (new-york style) — all components live in `client/src/components/ui/`
- **Animations**: Framer Motion for scroll reveals, hover effects, and entrance animations
- **Forms**: react-hook-form with Zod resolver for contact form validation
- **State Management**: TanStack React Query for server state (contact form submission)
- **Dark Mode**: Toggle stored in localStorage, applies `dark` class to document root
- **Fonts**: Inter and Poppins from Google Fonts

## Backend (server/)
- **Framework**: Express 5 on Node.js with TypeScript (run via `tsx`)
- **Architecture**: Simple REST API with a single POST `/api/contact` endpoint
- **Dev server**: Vite dev server integrated as Express middleware (in `server/vite.ts`) for HMR during development
- **Production**: Client is built to `dist/public`, server is bundled with esbuild to `dist/index.cjs`
- **Request logging**: Custom middleware logs API request method, path, status, and duration

## Shared Code (shared/)
- **Schema** (`shared/schema.ts`): Drizzle ORM table definitions and Zod validation schemas using `drizzle-zod`
- **Routes** (`shared/routes.ts`): API contract definitions with Zod schemas for input/output types, shared between client and server

## Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Connection**: `pg` Pool using `DATABASE_URL` environment variable
- **Schema**: Single `messages` table with fields: id (serial), name, email, phone (optional), message, createdAt
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization
- **Storage layer**: `server/storage.ts` implements `IStorage` interface with `DatabaseStorage` class

## Build System
- **Dev**: `npm run dev` — runs `tsx server/index.ts` which sets up Vite middleware for HMR
- **Build**: `npm run build` — runs custom `script/build.ts` that builds the client with Vite and bundles the server with esbuild
- **Production**: `npm start` — runs the bundled `dist/index.cjs`
- **Type checking**: `npm run check` — runs TypeScript compiler
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

# External Dependencies

## Database
- **PostgreSQL** — Required. Connection string must be provided via `DATABASE_URL` environment variable
- **Drizzle ORM** — Database ORM with `drizzle-kit` for schema management
- **connect-pg-simple** — Session store (available but not currently used for sessions)

## Key NPM Packages
- **express** v5 — HTTP server
- **vite** + **@vitejs/plugin-react** — Frontend build tool and dev server
- **react** + **react-dom** — UI framework
- **wouter** — Lightweight client-side router
- **react-scroll** — Smooth scrolling to page sections
- **framer-motion** — Animation library
- **@tanstack/react-query** — Server state management
- **react-hook-form** + **@hookform/resolvers** — Form handling with Zod validation
- **zod** + **drizzle-zod** — Schema validation
- **tailwindcss** + **postcss** + **autoprefixer** — CSS framework
- **shadcn/ui components** (Radix UI primitives) — Full set of accessible UI components
- **lucide-react** — Icon library
- **class-variance-authority** + **clsx** + **tailwind-merge** — Utility styling helpers

## Replit-Specific
- **@replit/vite-plugin-runtime-error-modal** — Runtime error overlay in development
- **@replit/vite-plugin-cartographer** — Dev tooling (dev only)
- **@replit/vite-plugin-dev-banner** — Dev banner (dev only)