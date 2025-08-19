import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';

export const notices = pgTable("notices", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  publishedAt: timestamp("published_at").defaultNow(),
  audience: varchar("audience", { length: 50 }).default('All'), // e.g., All, HR, Employees
});
