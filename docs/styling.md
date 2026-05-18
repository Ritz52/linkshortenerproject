# Styling & UI Components

## Core Rule: Tailwind CSS + shadcn/ui

This project uses **Tailwind CSS v4** for styling and **shadcn/ui** for UI components. Do not create custom CSS classes or custom components.

**Key principle**: Compose shadcn/ui components with Tailwind utilities. Never build custom styled components.

## Tailwind CSS Utility-First Approach

Tailwind CSS is utility-first — use Tailwind's pre-built classes instead of writing CSS.

### Common Utilities

**Spacing**:
```tsx
<div className="m-4">         {/* margin: 1rem */}
<div className="p-8">         {/* padding: 2rem */}
<div className="gap-3">       {/* gap: 0.75rem (flexbox) */}
```

**Layout**:
```tsx
<div className="flex">                    {/* display: flex */}
<div className="flex justify-center">    {/* flex with center alignment */}
<div className="grid grid-cols-2">      {/* CSS grid with 2 columns */}
<div className="w-full">                {/* width: 100% */}
<div className="h-screen">              {/* height: 100vh */}
```

**Typography**:
```tsx
<p className="text-sm">              {/* font-size: 0.875rem */}
<p className="font-bold">            {/* font-weight: bold */}
<p className="text-gray-500">        {/* color: gray-500 */}
<p className="text-center">          {/* text-align: center */}
```

**Colors**:
```tsx
<div className="bg-blue-500">        {/* background-color: blue-500 */}
<p className="text-red-600">         {/* color: red-600 */}
<button className="border-gray-300"> {/* border-color: gray-300 */}
```

**Responsive Design**:
```tsx
{/* Mobile first — base styles apply to all sizes */}
<div className="w-full md:w-1/2 lg:w-1/3">
  {/* width: 100% on mobile, 50% on tablets (md), 33% on desktop (lg) */}
</div>

{/* Common breakpoints */}
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

**Hover & Interactive States**:
```tsx
<button className="bg-blue-500 hover:bg-blue-600">
  {/* Background color changes on hover */}
</button>

<input className="border border-gray-300 focus:border-blue-500 focus:outline-none" />

<div className="opacity-50 hover:opacity-100">
  {/* Opacity changes on hover */}
</div>
```

**Dark Mode**:
```tsx
<div className="bg-white dark:bg-gray-900">
  {/* White in light mode, dark gray in dark mode */}
</div>

<p className="text-black dark:text-white">
  {/* Black text in light mode, white in dark mode */}
</p>
```

## shadcn/ui Component Customization

shadcn/ui components are **unstyled** by design — you customize them with Tailwind CSS. All components accept a `className` prop.

### Using className Prop

```tsx
import { Button } from "@/components/ui/button"

export function MyComponent() {
  return (
    <>
      {/* Default shadcn/ui styling */}
      <Button>Default</Button>

      {/* Add custom Tailwind classes */}
      <Button className="w-full">Full Width</Button>
      <Button className="text-lg px-8 py-4">Large Button</Button>
      <Button className="bg-green-500 hover:bg-green-600">Custom Color</Button>
    </>
  )
}
```

### Combining Classes with `cn()`

Use the `cn()` utility (from `@/lib/utils.ts`) to conditionally combine Tailwind classes:

```tsx
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface CustomButtonProps {
  variant?: "primary" | "secondary"
  isLoading?: boolean
}

export function CustomButton({ 
  variant = "primary", 
  isLoading,
  ...props 
}: CustomButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Button
      className={cn(
        "px-4 py-2",
        variant === "primary" && "bg-blue-500 text-white",
        variant === "secondary" && "bg-gray-200 text-black",
        isLoading && "opacity-50 cursor-not-allowed"
      )}
      disabled={isLoading}
      {...props}
    />
  )
}
```

The `cn()` function:
- Merges multiple class strings
- Removes duplicate classes
- Handles conditional classes cleanly
- Prevents Tailwind conflicts

## Common shadcn/ui Components

### Button
```tsx
import { Button } from "@/components/ui/button"

<Button>Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost">Ghost</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button disabled>Disabled</Button>
```

### Input
```tsx
import { Input } from "@/components/ui/input"

<Input placeholder="Enter text..." />
<Input type="email" placeholder="Email..." />
<Input type="password" placeholder="Password..." />
<Input disabled value="Read only" />
```

### Card
```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>
```

### Form
```tsx
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"

export function MyForm() {
  const form = useForm()

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormDescription>Enter your email address</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
```

### Dialog (Modal)
```tsx
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    Dialog content here
  </DialogContent>
</Dialog>
```

### Dropdown Menu
```tsx
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost">⋮</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Tabs
```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

### Badge
```tsx
import { Badge } from "@/components/ui/badge"

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>
```

### Alert
```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

<Alert>
  <AlertTitle>Alert Title</AlertTitle>
  <AlertDescription>This is an alert message</AlertDescription>
</Alert>
```

## Responsive Design Patterns

### Mobile-First Approach
Always write mobile styles first, then add responsive modifiers:

```tsx
{/* Mobile (base), tablet (md), desktop (lg) */}
<div className="
  w-full        {/* mobile: full width */}
  md:w-1/2      {/* tablet: 50% width */}
  lg:w-1/3      {/* desktop: 33% width */}
  p-4           {/* mobile: small padding */}
  md:p-6        {/* tablet: medium padding */}
  lg:p-8        {/* desktop: large padding */}
">
  Content
</div>
```

### Container Queries
For layout changes based on container size:

```tsx
<div className="@container">
  <div className="
    grid grid-cols-1
    @md:grid-cols-2
    @lg:grid-cols-3
  ">
    Cards
  </div>
</div>
```

### Flexible Grids
```tsx
{/* Responsive grid that wraps */}
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  {items.map(item => <Card key={item.id}>{item.name}</Card>)}
</div>
```

## Dark Mode Implementation

Tailwind CSS includes built-in dark mode support. Use the `dark:` modifier:

```tsx
export function DarkModeComponent() {
  return (
    <div className="bg-white dark:bg-gray-900">
      <p className="text-black dark:text-white">Text color changes</p>
      <button className="
        bg-blue-500 text-white
        dark:bg-blue-700 dark:text-gray-100
      ">
        Button
      </button>
    </div>
  )
}
```

**Important**: Dark mode colors should have sufficient contrast. Test with WCAG AA standards (4.5:1 for text).

## Avoiding Custom CSS

### ❌ DON'T: Write Custom CSS

```tsx
// Custom CSS file
.custom-button {
  padding: 8px 16px;
  background-color: #3b82f6;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.custom-button:hover {
  background-color: #2563eb;
}

// Component
export function MyButton() {
  return <button className="custom-button">Click</button>
}
```

### ✅ DO: Use Tailwind + shadcn/ui

```tsx
import { Button } from "@/components/ui/button"

export function MyButton() {
  return (
    <Button className="px-4 py-2 bg-blue-500 hover:bg-blue-600">
      Click
    </Button>
  )
}
```

## CSS Modules (When Absolutely Necessary)

CSS modules should be rare. Only use for:
- Complex animations that Tailwind can't express
- Scoped styles that prevent naming conflicts

```tsx
import styles from "./Component.module.css"

export function ComplexAnimation() {
  return (
    <div className={styles.animatedBox}>
      {/* Custom animation */}
    </div>
  )
}
```

```css
/* Component.module.css */
.animatedBox {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

**Strongly prefer Tailwind's animation utilities** before using CSS modules.

## Accessibility in Styling

### Color Contrast
Ensure sufficient contrast between text and background (WCAG AA minimum 4.5:1 for small text):

```tsx
{/* ✅ Good contrast */}
<p className="text-gray-900 bg-white">High contrast</p>

{/* ⚠️ Poor contrast - avoid */}
<p className="text-gray-300 bg-white">Low contrast</p>
```

### Focus Indicators
Always show focus states for keyboard users:

```tsx
<button className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  Keyboard accessible
</button>
```

### Reduced Motion
Respect user preferences for animations:

```tsx
<div className="
  opacity-0 animate-fadeIn
  motion-reduce:animate-none
">
  Respects prefers-reduced-motion
</div>
```

### Text Size
Use relative font sizes that can scale with user preferences:

```tsx
{/* ✅ Good - respects user font size preferences */}
<p className="text-base">Default text</p>
<p className="text-sm">Small text</p>
<p className="text-lg">Large text</p>

{/* ❌ Avoid - locks to fixed pixel size */}
<p style={{ fontSize: "16px" }}>Fixed size</p>
```

## Customizing shadcn/ui Theme

shadcn/ui components read Tailwind's theme from `tailwind.config.ts`. To customize colors, spacing, or other theme values:

1. Edit `tailwind.config.ts`:
```tsx
export default {
  theme: {
    extend: {
      colors: {
        primary: "#your-color",
      },
    },
  },
}
```

2. Update component styles in `components/ui/` if needed
3. Use new custom colors in components:
```tsx
<Button className="bg-primary">Custom Button</Button>
```

## Common Patterns

### Centered Content
```tsx
<div className="flex items-center justify-center min-h-screen">
  <Card>Centered card</Card>
</div>
```

### Sticky Header
```tsx
<header className="sticky top-0 bg-white dark:bg-gray-900 shadow-md">
  Navigation
</header>
```

### Loading State
```tsx
<Button disabled className="opacity-70 cursor-not-allowed">
  <span className="animate-spin">⟳</span> Loading...
</Button>
```

### Empty State
```tsx
<div className="flex flex-col items-center justify-center py-12 text-center">
  <p className="text-gray-500 mb-4">No results found</p>
  <Button>Create one</Button>
</div>
```

### Gradient Background
```tsx
<div className="bg-gradient-to-r from-blue-500 to-purple-600">
  Gradient background
</div>
```

## Checklist

- [ ] All styling uses Tailwind CSS utilities
- [ ] All UI components are from shadcn/ui
- [ ] No custom CSS files created (except CSS modules for rare cases)
- [ ] `cn()` utility used for conditional classes
- [ ] Responsive design uses mobile-first approach
- [ ] Dark mode variants included where appropriate
- [ ] Color contrast meets WCAG AA standards
- [ ] Focus states visible for keyboard navigation
- [ ] No inline `style` props
- [ ] Animations respect `prefers-reduced-motion`

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Component Library](https://ui.shadcn.com)
- [Tailwind CSS Color Palette](https://tailwindcss.com/docs/customizing-colors)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Dark Mode](https://tailwindcss.com/docs/dark-mode)
