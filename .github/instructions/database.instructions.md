---
description: Database schema and Drizzle ORM patterns for database operations
applyTo:
  - "db/**"
  - "**/schema*"
  - "drizzle/**"
---

# Database Schema & Drizzle ORM

## Database Setup

### Configuration

- **ORM**: Drizzle ORM v0.45.2
- **Database**: Neon Serverless PostgreSQL
- **Config File**: `drizzle.config.ts`
- **Schema File**: `db/schema.ts`
- **Connection**: `db/index.ts`

### Environment Variables

```env
DATABASE_URL=postgresql://user:password@host/database
```

## Schema Design

### Links Table

The primary table for storing shortened links:

```typescript
// db/schema.ts
import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  varchar,
} from "drizzle-orm/pg-core";

export const links = pgTable("links", {
  id: serial("id").primaryKey(),
  shortCode: varchar("short_code", { length: 10 }).unique().notNull(),
  originalUrl: text("original_url").notNull(),
  userId: text("user_id").notNull(), // Clerk user ID
  title: varchar("title", { length: 255 }),
  description: text("description"),
  clicks: integer("clicks").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at"), // Optional expiration
});
```

### Database Indexes

Create indexes for frequently queried fields:

```typescript
export const shortCodeIndex = index("idx_short_code").on(links.shortCode);
export const userIdIndex = index("idx_user_id").on(links.userId);
export const createdAtIndex = index("idx_created_at").on(links.createdAt);
```

## Drizzle ORM Usage Patterns

### Insert Records

```typescript
import { db } from "@/db";
import { links } from "@/db/schema";

const newLink = await db
  .insert(links)
  .values({
    shortCode: "abc123",
    originalUrl: "https://example.com/very/long/url",
    userId: clerkUserId,
    title: "My Link",
  })
  .returning();
```

### Select Records

```typescript
// Select by short code
const link = await db
  .select()
  .from(links)
  .where(eq(links.shortCode, "abc123"))
  .limit(1);

// Select all user's links
import { eq } from "drizzle-orm";

const userLinks = await db
  .select()
  .from(links)
  .where(eq(links.userId, clerkUserId))
  .orderBy(desc(links.createdAt));
```

### Update Records

```typescript
import { eq, sql } from "drizzle-orm";

// Increment click counter
await db
  .update(links)
  .set({
    clicks: sql`${links.clicks} + 1`,
    updatedAt: new Date(),
  })
  .where(eq(links.id, linkId));
```

### Delete Records

```typescript
import { eq } from "drizzle-orm";

await db.delete(links).where(eq(links.id, linkId));
```

## Migration Strategy

- Generate migrations using Drizzle Kit: `npx drizzle-kit generate`
- Apply migrations: `npx drizzle-kit migrate`
- Always review generated migrations before applying
- Keep migration history in version control

## Best Practices

- Always use parameterized queries (Drizzle handles this)
- Validate data before insert/update
- Use transactions for multi-step operations
- Return only necessary fields from queries
- Implement proper error handling for database operations
- Use indexes for frequently filtered/sorted columns
- Add soft deletes if needed (isDeleted field with timestamp)

## Connection Management

```typescript
// db/index.ts
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```
