# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

RevouGC is a UGC (User Generated Content) Marketing Platform that connects brands with creators. It's built as a monorepo with a Vite React frontend and an Express backend.

## Commands

```sh
# Development
npm run dev                    # Start Vite dev server
npm run serve:express          # Start Express server (backend)

# Build
npm run build                  # Production build
npm run build:dev             # Development build
npm run build:analyze         # Build with bundle analysis

# Testing
npm test                       # Run tests once
npm run test:watch           # Run tests in watch mode

# Linting & Analysis
npm run lint                  # Run ESLint
npm run analyze:bundle        # Analyze bundle size
npm run audit:prelaunch       # Pre-launch audit
```

## Architecture

### Frontend (`src/`)

- **Pages** (`src/pages/`): Route-level components - Index, Admin, Login, About, Feedback, LocalBrands, OnlineBrands, PrivacyPolicy, Terms
- **Components** (`src/components/`): Reusable UI components
  - `ui/`: shadcn/ui component library (Radix primitives)
  - `sections/`: Section-specific components (Hero, Features, Pricing, etc.)
  - `admin/`, `auth/`, `layout/`, `performance/`: Domain-specific components
- **Hooks** (`src/hooks/`): Custom React hooks - useAuth, useDebounce, useInView, useIntersectionObserver, useVideoInView
- **Data** (`src/data/`): Client-side state stores
- **Lib** (`src/lib/`): Utilities (utils.ts with cn() for Tailwind class merging)

### Backend (`server/`)

- **Express server** with rate limiting, compression, CORS
- **Routes** (`server/routes/`): products.js, videos.js
- **Middleware** (`server/middleware/`): Authentication, validation
- **Models** (`server/models/`): MongoDB schemas via Mongoose
- **SEO** (`server/seo/`): Server-side SEO rendering

### Database

- **Supabase**: Primary database (see supabase_schema.sql, supabase_setup.sql)
- **MongoDB**: Additional data via Mongoose (server/models/)

### Styling

- Tailwind CSS with custom configuration
- shadcn/ui components using Radix UI primitives
- Framer Motion for animations
- GSAP for complex animations
- Lenis for smooth scrolling

## Key Patterns

- **Authentication**: Supabase Auth + custom useAuth hook
- **Data Fetching**: TanStack React Query
- **State Management**: Client-side stores in src/data/
- **Component Library**: All components in src/components/ui/ follow shadcn conventions
- **Video Management**: Supabase storage with lazy loading and viewport awareness

## Environment

- `.env` for local development (already exists)
- `.env.production.example` for production configuration
- Environment variables required: Supabase URL/key, MongoDB connection