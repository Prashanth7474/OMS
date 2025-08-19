import { pgTable, serial, integer, text, timestamp, date, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const performanceReviews = pgTable('performance_reviews', {
  reviewId: serial('review_id').primaryKey(),
  employeeId: varchar('employee_id').notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  reviewedBy: varchar('reviewed_by').notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  score: integer('score').notNull(),
  comments: text('comments'),
  reviewedAt: timestamp('reviewed_at').defaultNow(),

  // ✅ Audit fields
  createdBy: varchar('created_by').references(() => employees.employeeId),
  updatedBy: varchar('updated_by').references(() => employees.employeeId),
  deletedAt: timestamp('deleted_at'),
  updatedAt: timestamp('updated_at'),
});
