---
description: This file describes the overall architecture of the URL shortener project.
applyTo: **/*.ts, **/*.tsx, **/*.tsx, **/*.css
---

# Project Architecture

## Project Overview

This is a URL shortener application built with Next.js 16.2.6, TypeScript, and modern web technologies. It enables users to create short, memorable links that redirect to longer URLs.

## Directory Structure

```
linkshortenerproject/
├── app/                          # Next.js App Router directory
│   ├── layout.tsx               # Root layout with Clerk auth provider
│   ├── page.tsx                 # Home page / dashboard
│   ├── api/                     # API routes (to be created)
│   │   ├── shorten/            # POST endpoint to create short links
│   │   ├── redirect/[id]/       # Redirect logic
│   │   └── stats/[id]/          # Link statistics
│   └── globals.css              # Global Tailwind styles
├── components/
│   ├── ui/                      # shadcn/ui components
│   │   └── button.tsx           # Reusable button component
│   └── features/                # Feature-specific components (to be created)
│       ├── LinkForm.tsx         # Form to create new links
│       ├── LinksList.tsx        # Display user's links
│       └── LinkStats.tsx        # Statistics for a link
├── db/
│   ├── index.ts                 # Database connection setup
│   └── schema.ts                # Drizzle ORM schema definitions
├── lib/
│   └── utils.ts                 # Utility functions
├── public/                       # Static assets
├── docs/                         # Agent instructions & guidelines (this directory)
├── drizzle.config.ts            # Drizzle ORM configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
└── tsconfig.json                # TypeScript configuration
```

## Data Flow

### Link Creation Flow

1. User submits form with long URL
2. Frontend validates input
3. Sends POST request to `/api/shorten`
4. Backend generates unique short ID
5. Creates database record with metadata
6. Returns short URL to frontend
7. User can copy/share shortened link

### Link Redirect Flow

1. User accesses `[domain]/[shortCode]`
2. Route matches `/api/redirect/[id]` dynamic route
3. Database lookup for matching short link
4. Increments click counter
5. Redirects to original URL

## Architecture Principles

- **Separation of Concerns**: UI, business logic, and database layers are distinct
- **Type Safety**: Full TypeScript across the stack for compile-time safety
- **Component-Based**: Reusable, composable React components
- **API-First**: Clear API contracts between frontend and backend
- **Database-Driven**: All persistent data flows through Drizzle ORM
