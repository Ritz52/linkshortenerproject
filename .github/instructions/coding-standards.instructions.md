---
description: Coding standards and conventions for all TypeScript/TSX files
applyTo:
  - "**/*.{ts,tsx}"
---

# Coding Standards & Conventions

## Language & Format

- **Language**: TypeScript (strict mode enabled)
- **Module System**: ES modules
- **Code Style**: Follow ESLint configuration in `eslint.config.mjs`
- **File Naming**:
  - Components: PascalCase (e.g., `LinkForm.tsx`)
  - Utils/helpers: camelCase (e.g., `generateShortCode.ts`)
  - API routes: kebab-case (e.g., `api/shorten/route.ts`)
  - Constants: SCREAMING_SNAKE_CASE (e.g., `MAX_URL_LENGTH`)

## TypeScript Best Practices

- Always explicitly type function parameters and return values
- Use interfaces for object shapes, types for unions/primitives
- Avoid `any` — use `unknown` with type guards if necessary
- Export types explicitly: `export type MyType = {...}`
- Enable strict null checks in all code

## Component Standards

- Use functional components with React hooks
- Keep components focused and single-responsibility
- Extract repetitive JSX into smaller components
- Use prop destructuring for cleaner signatures
- Document complex props with JSDoc comments

Example:

```typescript
interface LinkFormProps {
  onSubmit: (url: string) => Promise<void>;
  isLoading?: boolean;
}

/**
 * Form component for creating shortened links
 * @param onSubmit - Callback when form is submitted with URL
 * @param isLoading - Whether submission is in progress
 */
export function LinkForm({ onSubmit, isLoading = false }: LinkFormProps) {
  // Implementation
}
```

## Function Organization

- Place imports at top
- Define types/interfaces next
- Helper functions before main export
- Default export at end of file
- One component per file (unless very tightly coupled)

## Error Handling

- Always handle promises with try/catch in async functions
- Return meaningful error messages to users
- Log errors to console in development
- Never swallow errors silently
- Use custom error types for domain-specific errors

## Comments & Documentation

- Use JSDoc comments for exported functions and components
- Inline comments only for non-obvious logic
- Keep comments up-to-date with code changes
- Avoid redundant comments that repeat the code

## Code Organization Patterns

```typescript
// 1. Imports
import { useCallback } from 'react';
import { Button } from '@/components/ui/button';

// 2. Type definitions
interface MyComponentProps {
  onAction: () => void;
}

// 3. Helper functions
const validateInput = (input: string): boolean => {
  return input.length > 0;
};

// 4. Main component
export function MyComponent({ onAction }: MyComponentProps) {
  const handleClick = useCallback(() => {
    onAction();
  }, [onAction]);

  return <Button onClick={handleClick}>Click me</Button>;
}
```

## Imports Organization

- Group imports: external libraries, then internal modules
- Use path aliases: `@/components`, `@/db`, `@/lib`
- Sort imports alphabetically within groups

```typescript
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { links } from "@/db/schema";
import { generateShortCode } from "@/lib/utils";
```
