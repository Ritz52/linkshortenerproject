# Component Architecture & Patterns

## Core Rule: shadcn/ui Only

**ALL UI elements in this app use shadcn/ui. DO NOT create any custom components. ALWAYS use shadcn/ui components.**

Never build custom button, input, dialog, card, or other UI components. shadcn/ui provides a comprehensive set of accessible, unstyled components that can be customized via Tailwind CSS.

## UI Component Organization

### shadcn/ui Components
Located in `components/ui/` — these are pre-built, production-ready components imported from shadcn/ui. Examples:
- `button`, `input`, `form`, `dialog`, `card`, `dropdown-menu`, `navigation-menu`
- `sheet`, `tabs`, `toast`, `tooltip`, `badge`, `avatar`
- `accordion`, `alert`, `popover`, `select`, `checkbox`, `radio-group`

**Usage**: Import and use directly in your feature components.

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function MyFeature() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Title</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
```

### Feature Components
Located in `components/` (root level) — domain-specific, application-logic components that **compose shadcn/ui components**.

Examples:
- `LinkForm.tsx` — form for creating links (uses `Form`, `Input`, `Button` from shadcn/ui)
- `LinkStats.tsx` — displays link statistics (uses `Card`, `Badge` from shadcn/ui)
- `LinkList.tsx` — renders list of links (composes `Card`, `Button`, `DropdownMenu` from shadcn/ui)

**Structure**: Feature components should be thin wrappers that handle state, logic, and data, delegating UI rendering to shadcn/ui components.

```tsx
// ✅ GOOD: Feature component composing shadcn/ui
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LinkForm({ onSubmit }: { onSubmit: (url: string) => void }) {
  const [url, setUrl] = useState("")
  
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(url) }}>
      <Input 
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
      />
      <Button type="submit">Create Link</Button>
    </form>
  )
}
```

```tsx
// ❌ WRONG: Creating custom UI component
export function LinkForm({ onSubmit }: { onSubmit: (url: string) => void }) {
  // Don't do this!
  return (
    <div className="border rounded-md p-4">
      <input className="border px-2 py-1" />
      <div className="bg-blue-500 text-white px-4 py-2">Create</div>
    </div>
  )
}
```

## Component Props Patterns

### Type-Safe Props
Always define explicit TypeScript interfaces for component props:

```tsx
interface LinkCardProps {
  id: string
  shortUrl: string
  originalUrl: string
  clicks: number
  onDelete: (id: string) => void
}

export function LinkCard({ id, shortUrl, originalUrl, clicks, onDelete }: LinkCardProps) {
  return (
    <Card>
      <CardContent>
        <p>{shortUrl}</p>
        <p className="text-sm text-gray-500">{originalUrl}</p>
        <p>Clicks: {clicks}</p>
        <Button variant="destructive" onClick={() => onDelete(id)}>Delete</Button>
      </CardContent>
    </Card>
  )
}
```

### Variant Props with Tailwind
Use shadcn/ui's variant system (via `cn()` utility) rather than creating new props:

```tsx
// ✅ GOOD: Use shadcn/ui variant props
<Button variant="destructive" size="lg">Delete</Button>
<Button variant="outline" disabled>Disabled</Button>

// ❌ WRONG: Don't invent custom props
<Button type="danger" large>Delete</Button>
```

## Client vs Server Components

### Client Components ("use client")
- Handle user interaction and real-time state
- Use React hooks (`useState`, `useEffect`, `useContext`)
- Use Clerk hooks for authentication (`useAuth`, `useUser`)
- Fetch data with client-side libraries

**When to use**: Form components, interactive UI, conditional rendering based on user interaction

```tsx
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LinkForm() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    // Client-side logic
    setLoading(false)
  }

  return (
    <>
      <Input value={url} onChange={(e) => setUrl(e.target.value)} />
      <Button onClick={handleSubmit} disabled={loading}>Create</Button>
    </>
  )
}
```

### Server Components (Default)
- Render on the server, send HTML to client
- Access databases and server APIs directly
- Cannot use hooks or event handlers
- Better for performance and security

**When to use**: Layout components, list displays, data fetching, pages

```tsx
// No "use client" — this is a server component
import { getUserLinks } from "@/db/queries"
import { LinkCard } from "./LinkCard"

export async function LinksList({ userId }: { userId: string }) {
  const links = await getUserLinks(userId)

  return (
    <div className="grid gap-4">
      {links.map(link => (
        <LinkCard key={link.id} {...link} />
      ))}
    </div>
  )
}
```

## React Hooks Best Practices

### Common Hooks
- `useState` — manage component state
- `useEffect` — side effects (data fetching, subscriptions)
- `useCallback` — memoize functions
- `useContext` — share data without prop drilling
- `useRef` — access DOM elements directly (avoid when possible)

### Clerk Authentication Hooks (Client Components Only)
- `useAuth()` — get `userId`, `sessionId`, `getToken()`
- `useUser()` — get full user object with metadata
- `useClerk()` — access sign out and other Clerk methods

```tsx
"use client"

import { useUser } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"

export function UserGreeting() {
  const { user, isLoaded } = useUser()

  if (!isLoaded) return <p>Loading...</p>
  if (!user) return <p>Sign in to continue</p>

  return <p>Welcome, {user.firstName}!</p>
}
```

## Accessibility Standards

### Semantic HTML
Always use semantic HTML elements from shadcn/ui:

```tsx
// ✅ GOOD: Semantic elements
<Button>Action</Button>           {/* <button> element */}
<Card>Content</Card>               {/* <section> or <article> */}
<NavigationMenu>Links</NavigationMenu>  {/* <nav> element */}

// ❌ WRONG: Using div instead
<div onClick={onClick}>Click me</div>
<div className="card">Content</div>
```

### ARIA Labels
Add labels for screen readers:

```tsx
<Button aria-label="Delete this link">
  <TrashIcon className="w-4 h-4" />
</Button>

<Input 
  aria-label="Enter your URL"
  placeholder="https://example.com"
/>
```

### Keyboard Navigation
shadcn/ui components include keyboard support by default. Ensure:
- Buttons and interactive elements are focusable (Tab key)
- Form inputs accept keyboard input
- Modals are dismissible with Escape key
- No keyboard traps

### Color Contrast
shadcn/ui uses Tailwind CSS utilities that maintain WCAG AA contrast standards. When customizing with Tailwind, verify contrast ratios.

## Common Patterns

### Form with Validation
Use React Hook Form with shadcn/ui Form component:

```tsx
"use client"

import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function LinkForm() {
  const form = useForm()

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit">Create Link</Button>
      </form>
    </Form>
  )
}
```

### Modal Dialog
```tsx
"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function ConfirmDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm Action</DialogTitle>
          <DialogDescription>Are you sure?</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Confirm</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

### Dropdown Menu
```tsx
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function LinkActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">⋮</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={onEdit}>Edit</DropdownMenuItem>
        <DropdownMenuItem onClick={onDelete} className="text-red-600">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

## Styling Components

See [Styling & UI Components](/docs/styling.md) for:
- Tailwind CSS utility usage
- Customizing shadcn/ui components
- Dark mode implementation
- The `cn()` utility function
- Responsive design patterns

## Common Mistakes

| ❌ Mistake | ✅ Solution |
|-----------|-----------|
| Creating custom button component | Use `<Button>` from `@/components/ui/button` |
| Styling with inline `style` prop | Use Tailwind CSS classes |
| Drilling props through many levels | Use Context API or state management |
| Using `div` instead of semantic elements | Use shadcn/ui semantic components |
| Forgetting accessibility attributes | Add `aria-label`, `role`, keyboard support |
| Mixing custom and shadcn/ui styles | Stick to shadcn/ui + Tailwind CSS |

## Checklist

- [ ] All UI elements use shadcn/ui components
- [ ] No custom button, input, or card components created
- [ ] Feature components compose shadcn/ui, not replace it
- [ ] TypeScript props interfaces are defined
- [ ] Client vs Server component usage is correct
- [ ] Forms use React Hook Form + shadcn/ui Form
- [ ] Accessible markup with semantic HTML and ARIA labels
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Styling uses Tailwind CSS + `cn()` utility only
