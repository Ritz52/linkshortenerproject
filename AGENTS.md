<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# ⚠️ CRITICAL RULE: ALWAYS READ DOCUMENTATION FIRST

**Before writing ANY code, you MUST read the relevant individual documentation files in the `/docs` directory.** Do not skip this step. Do not assume you know how things work. The documentation contains essential patterns, conventions, and requirements specific to this project. Reading the wrong doc first or skipping docs entirely will result in code that doesn't follow project standards.

---

# Link Shortener - Agent Instructions

This document provides comprehensive guidelines for LLMs (including GitHub Copilot) working on the Link Shortener project. All guidelines are organized in separate documentation files in the `/docs` directory.

## Quick Reference

**Project Type**: Next.js 16.2.6 + TypeScript URL Shortener  
**Framework**: React 19 with Next.js App Router  
**Database**: PostgreSQL with Drizzle ORM  
**Authentication**: Clerk v7  
**Styling**: Tailwind CSS v4 + shadcn/ui  
**Node Version**: 18+

## Documentation Files

Navigate to these files for detailed guidance on specific topics:

### 1. [Architecture & Project Structure](/docs/architecture.md)
- Project overview and directory structure
- Data flow diagrams
- System architecture principles
- File organization and naming conventions

**When to read**: Before starting work on a new feature or component

### 2. [Coding Standards & Conventions](/docs/coding-standards.md)
- TypeScript best practices
- Component organization patterns
- Error handling strategies
- Code formatting and commenting guidelines
- Import organization

**When to read**: Before writing any code for this project

### 3. [Database Schema & Drizzle ORM](/docs/database.md)
- Database structure and tables
- Drizzle ORM patterns and usage
- Query examples (insert, select, update, delete)
- Migration strategy
- Index and optimization guidelines

**When to read**: When working with database operations or schema changes

### 4. [Component Architecture & Patterns](/docs/components.md)
- UI component organization (shadcn/ui vs feature components)
- Component props patterns
- Client vs Server components guidance
- React hooks best practices
- Accessibility standards

**When to read**: When creating or modifying React components

### 5. [Authentication with Clerk](/docs/authentication.md)
- Clerk setup and configuration
- Client-side auth hooks (useAuth, useUser, useClerk)
- Server-side authentication in API routes
- User metadata management
- Pre-built Clerk components
- **⚠️ IMPORTANT**: `middleware.ts` is **DEPRECATED** in Next.js 16.2.6. Use `proxy.ts` instead for authentication middleware.

**When to read**: When implementing authentication, protecting routes, or managing user sessions

### 6. [Styling & UI Components](/docs/styling.md)
- Tailwind CSS utility-first approach
- shadcn/ui component library usage
- Responsive design patterns
- Dark mode implementation
- Custom CSS and CSS modules
- The `cn()` utility function
- Accessibility in styling

**When to read**: When styling components or creating new UI elements

### 7. [API Routes & Backend Patterns](/docs/api-routes.md)
- Route handler structure and patterns
- Dynamic route handlers with parameters
- HTTP method handlers (GET, POST, PUT, DELETE)
- Request parsing and validation
- Error handling and custom error classes
- Authentication in API routes
- Response patterns and status codes

**When to read**: When creating or modifying API endpoints

## Key Principles

### 1. Type Safety First
- **Always** use TypeScript types explicitly
- Use `interface` for object shapes, `type` for unions/primitives
- Avoid `any` — use `unknown` with type guards
- Enable strict mode in all configurations

### 2. User-First Authentication
- Verify user identity in all protected operations
- Use Clerk's `auth()` in API routes
- Check `userId` before database operations
- Implement proper error responses (401/403)

### 3. Database Integrity
- Always use parameterized queries (Drizzle handles this)
- Validate data before database operations
- Include indexes for frequently filtered columns
- Scope queries to authenticated user's data

### 4. Accessible Components
- Use semantic HTML (`<button>`, `<form>`, `<nav>`)
- Add ARIA labels for screen readers
- Maintain sufficient color contrast (WCAG AA)
- Test keyboard navigation

### 5. Error Handling
- Catch all errors in try/catch blocks
- Log errors to console in development
- Return meaningful, user-friendly error messages
- Use appropriate HTTP status codes

## Common Tasks & Where to Find Guidance

| Task | Reference |
|------|-----------|
| Create a new component | [Components](/docs/components.md) + [Styling](/docs/styling.md) |
| Add an API endpoint | [API Routes](/docs/api-routes.md) + [Database](/docs/database.md) |
| Protect a route | [Authentication](/docs/authentication.md) |
| Style a component | [Styling](/docs/styling.md) |
| Work with database | [Database](/docs/database.md) |
| Understand project structure | [Architecture](/docs/architecture.md) |
| Follow code style | [Coding Standards](/docs/coding-standards.md) |

## Code Examples

### Creating a Protected API Route
See [API Routes - Auth in API Routes](/docs/api-routes.md#auth-in-api-routes)

### Building a Styled Component
See [Components - Feature Components](/docs/components.md#feature-components) + [Styling](/docs/styling.md#using-components)

### Database Query with User Scope
See [Database - Select Records](/docs/database.md#select-records)

### Client Component with Authentication
See [Authentication - useAuth Hook](/docs/authentication.md#useauth-hook-client-components-only)

## Testing Checklist

Before submitting code, verify:
- [ ] TypeScript compiles without errors (`npm run build`)
- [ ] ESLint passes (`npm run lint`)
- [ ] All user inputs are validated
- [ ] Protected operations check authentication
- [ ] Database queries are scoped to user
- [ ] Error messages are user-friendly
- [ ] Components are responsive (test on mobile)
- [ ] Accessibility is considered (keyboard nav, ARIA labels)
- [ ] No console errors or warnings in dev
- [ ] Code follows standards from [Coding Standards](/docs/coding-standards.md)

## Getting Started

**DO NOT SKIP DOCUMENTATION READING.** Every task requires reading at least one doc file first. Follow these steps in order:

1. **Read [Coding Standards](/docs/coding-standards.md) FIRST** — Every code change must follow these standards
2. **Read the relevant documentation file for your task:**
   - Building components → [Components](/docs/components.md)
   - Adding API endpoints → [API Routes](/docs/api-routes.md)
   - Database work → [Database](/docs/database.md)
   - Authentication → [Authentication](/docs/authentication.md)
   - Styling → [Styling](/docs/styling.md)
   - Understanding architecture → [Architecture](/docs/architecture.md)
3. **ONLY THEN** write code following the patterns and conventions you learned
4. **Verify** your code matches the standards from step 1

## Important Notes

- **Next.js Version**: This project uses Next.js 16.2.6 with breaking changes from older versions
- **React Version**: Uses React 19 with modern hooks and features
- **Database**: PostgreSQL via Neon with Drizzle ORM
- **Environment**: Use `.env.local` for local development variables
- **Deployment**: Ready for Vercel, Netlify, or self-hosted
- **⚠️ CRITICAL**: `middleware.ts` is **DEPRECATED** in Next.js 16.2.6. **NEVER** create or use `middleware.ts`. Use `proxy.ts` instead for authentication and routing logic.

## Quick Commands

```bash
# Development
npm run dev           # Start dev server (localhost:3000)

# Building
npm run build         # Production build
npm start             # Start production server

# Code Quality
npm run lint          # Run ESLint

# Database
npx drizzle-kit generate    # Generate migrations
npx drizzle-kit migrate     # Apply migrations
```

## Getting Help

1. Check the relevant documentation file in `/docs`
2. Search for examples within this file
3. Review existing code in the project
4. Check Next.js docs for framework-specific questions
5. Check Clerk docs for authentication questions
6. Check Drizzle ORM docs for database questions

---

**Last Updated**: May 2026  
**Next.js Version**: 16.2.6  
**React Version**: 19.2.4  
**TypeScript Version**: 5.x
