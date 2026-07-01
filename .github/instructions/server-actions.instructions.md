---
description: >-
  Server Actions architecture and patterns for all data mutations in the application.
  Follow this guide when implementing data modifications, creating new server actions,
  or working with form submissions and database operations.
applyTo: app/**/*.ts, app/**/*.tsx, data/**/*.ts
---

# Server Actions Architecture

This document defines the patterns and conventions for implementing Server Actions in the Link Shortener application. **All data mutations must go through Server Actions** — there are no exceptions.

## Core Principles

1. **Single Source of Mutation**: Server Actions are the ONLY way to modify data in the database
2. **Client → Server Flow**: Server Actions must be called from client components
3. **Type Safety**: All data passed to server actions must have explicit TypeScript types
4. **Validation Required**: Every server action must validate its input using Zod
5. **User Authentication**: Every server action must verify the user is logged in before database operations
6. **Data Abstraction**: Database operations use helper functions, never direct Drizzle queries
7. **Never Throw Errors**: Server actions MUST NEVER throw errors. Always catch errors and return them as part of the response object

## File Organization

### Naming Convention

Server action files **MUST** be named `actions.ts` and **MUST** be colocated in the same directory as the client component that calls them.

```
app/dashboard/
├── page.tsx          (Client component)
├── actions.ts        (Server actions for this component)
├── components/
│   ├── LinkForm.tsx
│   └── actions.ts    (Server actions for LinkForm.tsx)
└── styles.css
```

### Directory Structure

- **Server Action Files**: `app/**/actions.ts` — Use the "use server" directive at the top
- **Database Helpers**: `data/*.ts` — Pure functions that wrap Drizzle queries
- **Types**: Define request/response types in the same file as the server action or in a shared `types.ts`

## Implementation Pattern

### 1. Define Request Type

Use a TypeScript `interface` or `type` for the server action parameter:

```typescript
// app/dashboard/actions.ts
interface CreateLinkRequest {
  originalUrl: string;
  customSlug?: string;
  description?: string;
}
```

### 2. Create Zod Schema

Define validation schema **before** the server action:

```typescript
import { z } from 'zod';

const createLinkSchema = z.object({
  originalUrl: z.string().url('Must be a valid URL'),
  customSlug: z.string().min(3).max(20).optional(),
  description: z.string().max(500).optional(),
});
```

### 3. Implement Server Action

```typescript
'use server';

import { auth } from '@clerk/nextjs/server';
import { createLink } from '@/data/links';
import { createLinkSchema } from './schema';

export async function createLinkAction(data: CreateLinkRequest) {
  // 1. Validate input
  const validated = createLinkSchema.safeParse(data);
  if (!validated.success) {
    return { error: 'Invalid input', details: validated.error.flatten() };
  }

  // 2. Check authentication
  const { userId } = await auth();
  if (!userId) {
    return { error: 'Unauthorized: Please sign in' };
  }

  try {
    // 3. Call database helper (NOT direct Drizzle query)
    const result = await createLink(userId, validated.data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to create link:', error);
    return { error: 'Failed to create link' };
  }
}
```

### 4. Call from Client Component

```typescript
'use client';

import { createLinkAction } from './actions';

export function LinkForm() {
  const handleSubmit = async (formData: FormData) => {
    const data = {
      originalUrl: formData.get('url') as string,
      customSlug: formData.get('slug') as string | undefined,
      description: formData.get('description') as string | undefined,
    };

    const result = await createLinkAction(data);
    if (result.error) {
      // Handle error
      console.error(result.error);
    } else {
      // Handle success
      console.log('Link created:', result.data);
    }
  };

  return (
    <form action={handleSubmit}>
      {/* form fields */}
    </form>
  );
}
```

## Data Flow

```
Client Component
    ↓ (calls with typed data)
Server Action
    ↓ (validates with Zod)
Validation Schema
    ↓ (if valid, checks auth)
Authentication Check
    ↓ (if authenticated, calls helper)
Database Helper Function
    ↓ (executes Drizzle query)
Drizzle ORM
    ↓ (returns result)
Database
```

## Requirements Checklist

- [ ] Server action file is named `actions.ts`
- [ ] Server action is colocated with the calling client component
- [ ] "use server" directive is at the top of the file
- [ ] All input data has explicit TypeScript types (NOT `FormData`)
- [ ] Zod schema validates all input before use
- [ ] Server action checks `auth()` and verifies `userId` exists
- [ ] Database operations call helper functions from `/data` directory
- [ ] No direct Drizzle queries in server actions
- [ ] Server action has try/catch error handling
- [ ] **Server action NEVER throws errors** — always returns error objects instead
- [ ] Return type is consistent (e.g., `{ success: true, data: T } | { error: string }`)
- [ ] Console errors are logged for debugging

## Error Handling

**Server actions MUST NEVER throw errors.** Always catch errors and return them in the response object. This ensures:
- Client-side error handling is predictable
- No unhandled promise rejections
- Clear separation between validation errors, auth errors, and server errors

```typescript
try {
  const result = await createLink(userId, validated.data);
  return { success: true, data: result };  // ✅ Return success
} catch (error) {
  console.error('Failed to create link:', error);
  return { error: 'Failed to create link' };  // ✅ Return error, never throw
}
```

## Response Pattern

Use a consistent response format for all server actions:

```typescript
// Success response
{ success: true, data: { /* result data */ } }

// Validation error
{ error: 'Invalid input', details: { /* Zod errors */ } }

// Auth error
{ error: 'Unauthorized: Please sign in' }

// Server error
{ error: 'Failed to [action]: [reason]' }
```

## Database Helper Functions

Database helpers are pure functions that wrap Drizzle queries:

```typescript
// data/links.ts
import { db } from '@/db';
import { links } from '@/db/schema';

export async function createLink(
  userId: string,
  data: { originalUrl: string; customSlug?: string; description?: string }
) {
  const result = await db
    .insert(links)
    .values({
      userId,
      originalUrl: data.originalUrl,
      customSlug: data.customSlug,
      description: data.description,
    })
    .returning();

  return result[0];
}
```

Server actions call these helpers **only** — they never execute Drizzle queries directly.

## Examples

### Creating a Link

See [Implementation Pattern](#implementation-pattern) above for full example.

### Updating a Link

```typescript
'use server';

import { auth } from '@clerk/nextjs/server';
import { updateLink } from '@/data/links';
import { z } from 'zod';

const updateLinkSchema = z.object({
  id: z.string().uuid(),
  originalUrl: z.string().url().optional(),
  customSlug: z.string().min(3).max(20).optional(),
  description: z.string().max(500).optional(),
});

export async function updateLinkAction(
  data: z.infer<typeof updateLinkSchema>
) {
  const validated = updateLinkSchema.safeParse(data);
  if (!validated.success) {
    return { error: 'Invalid input', details: validated.error.flatten() };
  }

  const { userId } = await auth();
  if (!userId) {
    return { error: 'Unauthorized' };
  }

  try {
    const result = await updateLink(userId, validated.data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to update link:', error);
    return { error: 'Failed to update link' };
  }
}
```

### Deleting a Link

```typescript
'use server';

import { auth } from '@clerk/nextjs/server';
import { deleteLink } from '@/data/links';
import { z } from 'zod';

const deleteLinkSchema = z.object({
  id: z.string().uuid(),
});

export async function deleteLinkAction(data: z.infer<typeof deleteLinkSchema>) {
  const validated = deleteLinkSchema.safeParse(data);
  if (!validated.success) {
    return { error: 'Invalid input' };
  }

  const { userId } = await auth();
  if (!userId) {
    return { error: 'Unauthorized' };
  }

  try {
    await deleteLink(userId, validated.data.id);
    return { success: true };
  } catch (error) {
    console.error('Failed to delete link:', error);
    return { error: 'Failed to delete link' };
  }
}
```

## Common Mistakes to Avoid

❌ **Don't**: Throw errors from server actions
```typescript
// ❌ WRONG: Throwing errors
export async function action(data: LinkData) {
  try {
    const result = await createLink(userId, data);
    return { success: true, data: result };
  } catch (error) {
    throw new Error('Failed to create link');  // ❌ NEVER THROW
  }
}
```

✅ **Do**: Return errors in the response object
```typescript
// ✅ CORRECT: Return errors
export async function action(data: LinkData) {
  try {
    const result = await createLink(userId, data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to create link:', error);
    return { error: 'Failed to create link' };  // ✅ ALWAYS RETURN
  }
}
```

❌ **Don't**: Call server actions from server components
```typescript
// ❌ WRONG: Can't call server actions from server components
export default function Page() {
  return <createLinkAction data={{ url: 'https://...' }} />;
}
```

✅ **Do**: Call server actions from client components
```typescript
// ✅ CORRECT
'use client';

export default function Page() {
  const handleCreate = async () => {
    await createLinkAction({ url: 'https://...' });
  };
  return <button onClick={handleCreate}>Create</button>;
}
```

❌ **Don't**: Pass `FormData` directly or use `FormData` type
```typescript
// ❌ WRONG
export async function action(data: FormData) { }
```

✅ **Do**: Define explicit TypeScript types
```typescript
// ✅ CORRECT
interface LinkData {
  originalUrl: string;
  customSlug?: string;
}
export async function action(data: LinkData) { }
```

❌ **Don't**: Use Drizzle queries directly in server actions
```typescript
// ❌ WRONG
export async function action(data: LinkData) {
  const result = await db.insert(links).values(data).returning();
}
```

✅ **Do**: Use database helper functions
```typescript
// ✅ CORRECT
export async function action(data: LinkData) {
  const result = await createLink(userId, data);
}
```

## Related Documentation

- [Database Schema & Drizzle ORM](./database.instructions.md)
- [Coding Standards](./coding-standards.instructions.md)
- [Authentication with Clerk](./authentication.instructions.md)
- [Components Architecture](./components.instructions.md)
