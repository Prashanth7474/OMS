import { pgTable, serial, integer, timestamp, text, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const resignations = pgTable('resignations', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id').references(() => employees.employeeId),
  reason: text('reason'),
  resignedAt: timestamp('resigned_at'),
  status: varchar("status", { length: 50 }).default("Submitted"),
});
