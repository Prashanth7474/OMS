import { pgTable, serial, date, integer, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const attendanceRecords = pgTable('attendance_records', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id', { length: 10 }).notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  date: date('date').notNull(),
  status: varchar('status', { length: 20 }).notNull(), // Ideally: enum-like controlled values
});
