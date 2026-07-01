import {
  pgTable,
  integer,
  text,
  varchar,
  timestamp,
  index,
} from 'drizzle-orm/pg-core';

export const links = pgTable(
  'links',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    shortCode: varchar('short_code', { length: 20 }).unique().notNull(),
    originalUrl: text('original_url').notNull(),
    userId: text('user_id').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index('idx_short_code').on(table.shortCode),
    index('idx_user_id').on(table.userId),
  ],
);
