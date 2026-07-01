---
description: Read this before implementing or modifying authentication in the project.
applyTo: **/*.ts, **/*.tsx
---

# Authentication with Clerk

This application uses **Clerk** for all authentication. No other authentication methods should be used.

## Core Principle

**Clerk is the single source of truth for authentication.** All user identity, session management, and auth state flows through Clerk.

## Authentication Flow

### Homepage (`/`)

- If user is **not logged in**: Show homepage with sign in/up options
- If user is **logged in**: Redirect to `/dashboard`
  - Use `<SignedIn>` wrapper to detect logged-in state
  - Use `redirect()` from Next.js to send to `/dashboard`

### Dashboard (`/dashboard`)

- **Protected route** — requires user to be logged in
- Use middleware or `<SignedIn>` wrapper to enforce protection
- 401 Unauthorized if not authenticated
- Always redirect unauthenticated users to homepage

## Sign In & Sign Up

- **Always launch as a modal** (not full page)
- Use Clerk's `<SignInButton>` and `<SignUpButton>` components with mode set to modal
- Both should open modal dialogs, not navigate to separate pages

## Client-Side Hooks

Use these Clerk hooks in client components (marked with `'use client'`):

### `useAuth()`

Returns authentication state and methods:

```typescript
const { isSignedIn, userId, sessionId } = useAuth();
```

### `useUser()`

Returns current user object with metadata:

```typescript
const { user, isLoaded } = useUser();
```

### `useClerk()`

Returns Clerk instance for manual sign-out:

```typescript
const { signOut } = useClerk();
```

## Server-Side Authentication

In API routes and server components, use `auth()`:

```typescript
import { auth } from "@clerk/nextjs/server";

const { userId } = await auth();
if (!userId) {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
```

## Middleware Protection

Middleware should verify authentication before allowing access to protected routes.

Use Clerk's middleware integration:

```typescript
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});
```

## Component Patterns

### Protected Client Component

```typescript
'use client';
import { useAuth } from '@clerk/nextjs';
import { redirect } from 'next/navigation';

export default function ProtectedPage() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <div>Loading...</div>;
  if (!isSignedIn) redirect('/');

  return <div>Protected content</div>;
}
```

### Homepage with Redirect

```typescript
'use client';
import { useAuth } from '@clerk/nextjs';
import { redirect } from 'next/navigation';

export default function HomePage() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <div>Loading...</div>;
  if (isSignedIn) redirect('/dashboard');

  return (
    <div>
      <h1>Welcome</h1>
      <SignInButton mode="modal" />
      <SignUpButton mode="modal" />
    </div>
  );
}
```

### Sign Out Button

```typescript
'use client';
import { useClerk } from '@clerk/nextjs';

export function SignOutButton() {
  const { signOut } = useClerk();

  return (
    <button onClick={() => signOut({ redirectUrl: '/' })}>
      Sign Out
    </button>
  );
}
```

## Pre-Built Clerk Components

Use these ready-made Clerk components instead of building custom auth UI:

- `<SignInButton>` — Trigger sign in (supports mode="modal")
- `<SignUpButton>` — Trigger sign up (supports mode="modal")
- `<SignedIn>` — Show content only when user is signed in
- `<SignedOut>` — Show content only when user is signed out
- `<UserButton>` — User profile menu with sign-out option
- `<ClerkLoading>` — Show during auth state loading
- `<SignInForm>` — Full sign-in form
- `<SignUpForm>` — Full sign-up form

## Environment Variables

Required in `.env.local`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret
```

## Key Reminders

1. ✅ **Always check** `userId` before database operations
2. ✅ **Always use** `mode="modal"` for SignInButton and SignUpButton
3. ✅ **Always protect** `/dashboard` route
4. ✅ **Always redirect** logged-in homepage visitors to `/dashboard`
5. ❌ **Never** implement custom auth logic
6. ❌ **Never** use other auth libraries alongside Clerk
7. ❌ **Never** expose `CLERK_SECRET_KEY` to client

## Testing Auth

1. Visit homepage while signed out — should show sign in/up
2. Click sign in/up — should open as modal
3. Complete sign in/up flow
4. Should redirect to `/dashboard`
5. Visit homepage while signed in — should redirect to `/dashboard`
6. In dashboard, sign out — should redirect to homepage

## References

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js + Clerk Integration](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk React Hooks](https://clerk.com/docs/references/react/use-auth)
