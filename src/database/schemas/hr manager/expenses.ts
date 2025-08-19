import {
  pgTable,
  serial,
  integer,
  text,
  timestamp,
  boolean,
  numeric,
  varchar,
} from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const expenses = pgTable('expenses', {
  id: serial('id').primaryKey(),

  employeeId: varchar('employee_id', { length: 10 })
    .notNull()
    .references(() => employees.employeeId, { onDelete: 'cascade' }),

  category: text('category').notNull(), // e.g., Travel, Food, Equipment

  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),

  reason: text('reason').notNull(),

  approvedById: varchar('approved_by_id', { length: 10 })
    .references(() => employees.employeeId, { onDelete: 'set null' }),

  dateSubmitted: timestamp('date_submitted', { withTimezone: true }).defaultNow(),

  approved: boolean('approved').default(false),
});
