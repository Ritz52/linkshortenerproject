---
description: Styling with Tailwind CSS and shadcn/ui component customization
applyTo:
  - "components/**"
  - "app/**"
  - "**/*.css"
---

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
import { Button } from "@/components/ui/button";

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
  );
}
```

### Combining Classes with `cn()`

Use the `cn()` utility (from `@/lib/utils.ts`) to conditionally combine Tailwind classes:

```tsx
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CustomButtonProps {
  variant?: "primary" | "secondary";
  isLoading?: boolean;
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
        isLoading && "opacity-50 cursor-not-allowed",
      )}
      disabled={isLoading}
      {...props}
    />
  );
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>Content goes here</CardContent>
</Card>;
```

### Form

```tsx
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";

export function MyForm() {
  const form = useForm();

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
  );
}
```

### Dialog (Modal)

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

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
</Dialog>;
```
