---
description: This file describes the API route structure and backend patterns for the project.
applyTo: **/*.ts, **/*.tsx
---

# API Routes & Backend Patterns

## API Route Structure

### File Organization
```
app/
├── api/
│   ├── shorten/
│   │   └── route.ts          # POST /api/shorten
│   ├── redirect/
│   │   └── [id]/
│   │       └── route.ts      # GET /api/redirect/[id]
│   ├── stats/
│   │   └── [id]/
│   │       └── route.ts      # GET /api/stats/[id]
│   ├── links/
│   │   └── route.ts          # GET /api/links (list user's links)
│   └── links/
│       └── [id]/
│           └── route.ts      # DELETE /api/links/[id]
```

## Route Handler Patterns

### Basic Route Handler
```typescript
// app/api/shorten/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';

export async function POST(request: NextRequest) {
  try {
    // 1. Authenticate user
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 2. Parse request body
    const { originalUrl, title } = await request.json();

    // 3. Validate input
    if (!originalUrl || typeof originalUrl !== 'string') {
      return NextResponse.json(
        { error: 'Invalid originalUrl' },
        { status: 400 }
      );
    }

    const url = new URL(originalUrl); // Validate URL
    if (!url.protocol.startsWith('http')) {
      return NextResponse.json(
        { error: 'URL must start with http:// or https://' },
        { status: 400 }
      );
    }

    // 4. Business logic
    const shortCode = generateShortCode();
    const link = await db.insert(links).values({
      shortCode,
      originalUrl,
      userId,
      title,
    }).returning();

    // 5. Return response
    return NextResponse.json({
      id: link[0].id,
      shortCode: link[0].shortCode,
      shortUrl: `${process.env.NEXT_PUBLIC_APP_URL}/${link[0].shortCode}`,
      originalUrl: link[0].originalUrl,
    });
  } catch (error) {
    console.error('[/api/shorten] Error:', error);
    return NextResponse.json(
      { error: 'Failed to create short link' },
      { status: 500 }
    );
  }
}
```

### Dynamic Route Handlers
```typescript
// app/api/links/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { eq, and } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const linkId = parseInt(params.id);
    const link = await db
      .select()
      .from(links)
      .where(and(
        eq(links.id, linkId),
        eq(links.userId, userId)
      ))
      .limit(1);

    if (!link.length) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(link[0]);
  } catch (error) {
    console.error('[/api/links/:id] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const linkId = parseInt(params.id);

    // Verify ownership before deleting
    const link = await db
      .select()
      .from(links)
      .where(and(
        eq(links.id, linkId),
        eq(links.userId, userId)
      ))
      .limit(1);

    if (!link.length) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    await db.delete(links).where(eq(links.id, linkId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[/api/links/:id DELETE] Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete link' },
      { status: 500 }
    );
  }
}
```

### Redirect Route (Increment Clicks)
```typescript
// app/api/redirect/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { eq, sql } from 'drizzle-orm';
import { db } from '@/db';
import { links } from '@/db/schema';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const shortCode = params.id;

    // Fetch link and increment clicks in one operation
    const link = await db
      .update(links)
      .set({
        clicks: sql`${links.clicks} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(links.shortCode, shortCode))
      .returning();

    if (!link.length) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    // Redirect to original URL
    return NextResponse.redirect(new URL(link[0].originalUrl), {
      status: 301, // Permanent redirect
    });
  } catch (error) {
    console.error('[/api/redirect/:id] Error:', error);
    return NextResponse.json(
      { error: 'Redirect failed' },
      { status: 500 }
    );
  }
}
```

## HTTP Methods

### Supported Methods in Route Handlers
```typescript
export async function GET(request: NextRequest) {}
export async function POST(request: NextRequest) {}
export async function PUT(request: NextRequest) {}
export async function PATCH(request: NextRequest) {}
export async function DELETE(request: NextRequest) {}
export async function HEAD(request: NextRequest) {}
export async function OPTIONS(request: NextRequest) {}
```

## Request/Response Patterns

### Parsing Request Body
```typescript
// JSON
const data = await request.json();

// Form data
const formData = await request.formData();

// Text
const text = await request.text();

// Query parameters
const searchParams = request.nextUrl.searchParams;
const query = searchParams.get('q');
```

### Response Types
```typescript
// JSON
return NextResponse.json({ data: 'value' });

// With status
return NextResponse.json({ error: 'message' }, { status: 400 });

// Redirect
return NextResponse.redirect(new URL('/dashboard', request.url));

// With headers
return new NextResponse('content', {
  status: 200,
  headers: { 'Custom-Header': 'value' },
});

// Streaming
return new NextResponse(stream, { headers: { 'Content-Type': 'text/event-stream' } });
```

## Error Handling

### Standard Error Response
```typescript
export async function POST(request: NextRequest) {
  try {
    // ... operation
    return NextResponse.json(result);
  } catch (error) {
    // Log the full error
    console.error('[/api/route] Error:', error);

    // Return user-friendly error
    if (error instanceof ValidationError) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
```

### Custom Error Classes
```typescript
// lib/errors.ts
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends Error {
  constructor(resource: string) {
    super(`${resource} not found`);
    this.name = 'NotFoundError';
  }
}
```

## Request Validation

### Input Validation Pattern
```typescript
import { z } from 'zod';

const shortenSchema = z.object({
  originalUrl: z.string().url('Must be a valid URL'),
  title: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = shortenSchema.parse(body);

    // Safe to use data now
    // ...
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', issues: error.issues },
        { status: 400 }
      );
    }
    // ...
  }
}
```

## Best Practices

1. **Always Authenticate** - Check user context in protected routes
2. **Validate Input** - Use Zod or similar for request validation
3. **Check Ownership** - Verify users can only access/modify their own data
4. **Handle Errors** - Catch and log errors, return appropriate status codes
5. **Use Appropriate HTTP Methods** - GET for fetching, POST for creating, etc.
6. **Rate Limiting** - Implement rate limiting for abuse prevention
7. **Logging** - Log important operations for debugging
8. **Documentation** - Document endpoint purpose, params, and responses

## Testing API Routes

```typescript
// Test in browser or with fetch
const response = await fetch('/api/shorten', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ originalUrl: 'https://example.com' }),
});

const data = await response.json();
console.log(data);
```
