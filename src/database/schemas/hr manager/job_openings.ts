import { pgTable, serial, varchar, text, timestamp, integer } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';
import { departments } from '../employees/departments';
import { branches } from '../branch/branches';

export const jobOpenings = pgTable('job_openings', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  postedBy: varchar('posted_by', { length: 10 }).notNull().references(() => employees.employeeId, { onDelete: 'set null' }),
  departmentId: integer('department_id').notNull().references(() => departments.departmentId, { onDelete: 'set null' }),
  branchId: integer('branch_id').notNull().references(() => branches.branchId, { onDelete: 'set null' }),
  postedAt: timestamp('posted_at').defaultNow(),
});
