# replit.md

## Overview

This is a full-stack web application for a Brazilian digital agency ("Almeida & Moraes Digital"). It serves as a marketing landing page with a contact form that stores inquiries in a PostgreSQL database. The site features a modern dark theme with gradient accents and is built using React on the frontend with an Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives + Tailwind)
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript (compiled with tsx for development, esbuild for production)
- **API Pattern**: REST endpoints defined in shared/routes.ts with Zod schemas for type-safe request/response validation
- **Database**: PostgreSQL with Drizzle ORM
- **Development**: Vite dev server proxied through Express with HMR support

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: shared/schema.ts (single source of truth for database schema and types)
- **Migrations**: Drizzle Kit for schema push (npm run db:push)
- **Connection**: pg Pool with DATABASE_URL environment variable

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Drizzle table definitions and Zod insert schemas
- `routes.ts`: API route definitions with typed input/output schemas

This pattern ensures type safety across the stack - the same Zod schemas validate both client requests and server responses.

### Build System
- **Development**: `npm run dev` runs tsx to start the Express server which serves Vite middleware
- **Production**: `npm run build` uses Vite for client and esbuild for server, outputting to dist/
- **Static Serving**: Production serves built files from dist/public with SPA fallback

## External Dependencies

### Database
- **PostgreSQL**: Required via DATABASE_URL environment variable
- **connect-pg-simple**: Session storage (available but not currently configured)

### Third-Party Services
None currently integrated, but the build script includes bundling support for:
- Stripe (payments)
- OpenAI / Google Generative AI (AI features)
- Nodemailer (email)
- Passport (authentication)

### Key NPM Packages
- **@tanstack/react-query**: Server state management
- **drizzle-orm** + **drizzle-zod**: Database ORM with Zod schema generation
- **wouter**: Client-side routing
- **react-hook-form** + **@hookform/resolvers**: Form handling
- **lucide-react**: Icon library
- **date-fns**: Date utilities