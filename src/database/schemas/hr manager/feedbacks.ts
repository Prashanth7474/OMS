import { pgTable, serial, integer, text, timestamp, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const feedbacks = pgTable("feedbacks", {
  id: serial("id").primaryKey(),

  employeeId: varchar("employee_id", { length: 10 }) // Recipient
    .references(() => employees.employeeId, { onDelete: 'cascade' }),

  submittedBy: varchar("submitted_by", { length: 10 }) // Reviewer
    .references(() => employees.employeeId, { onDelete: 'cascade' }),

  rating: integer("rating").notNull(), // 1–5 (or 1–10)

  comments: text("comments"),

  submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow(),
});
