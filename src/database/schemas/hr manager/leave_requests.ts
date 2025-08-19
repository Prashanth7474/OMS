import { pgTable, serial, varchar, date } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const leaveRequests = pgTable('leave_requests', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id').references(() => employees.employeeId).notNull(),
  fromDate: date('from_date').notNull(),
  toDate: date('to_date').notNull(),
  reason: varchar("reason", { length: 500 }).notNull(),
  status: varchar('status', { length: 20 }).default('Pending'), // Pending | Approved | Rejected
});
