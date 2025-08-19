// src/database/schemas/operational_manager/expenses.ts
import { pgTable, serial, integer, text, timestamp, boolean, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const expenses = pgTable('expenses', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id',{length:20}).notNull().references(() => employees.employeeId),
  amount: integer('amount').notNull(),
  reason: text('reason').notNull(),
  dateSubmitted: timestamp('date_submitted', { withTimezone: true }).defaultNow(),
  approved: boolean('approved').default(false),
});
