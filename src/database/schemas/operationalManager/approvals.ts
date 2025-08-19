import { pgTable, serial, varchar, integer, timestamp } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const approvals = pgTable('approvals', {
  id: serial('id').primaryKey(),
  requestType: varchar('request_type', { length: 50 }).notNull(), // e.g., 'Leave', 'Asset'
  requestId: integer('request_id').notNull(), // polymorphic - no FK
  approvedBy: varchar('approved_by',{length:10}).references(() => employees.employeeId).notNull(),
  approvalDate: timestamp('approval_date', { withTimezone: true }).defaultNow(),
  status: varchar('status', { length: 50 }).default('Approved'),
});
