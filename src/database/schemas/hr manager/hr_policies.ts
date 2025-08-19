import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const hrPolicies = pgTable("hr_policies", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  publishedBy: varchar("published_by").references(() => employees.employeeId).notNull(),
  publishedAt: timestamp("published_at").defaultNow(),
});
