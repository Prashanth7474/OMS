// src/database/schemas/operational_manager/employee_movements.ts
import { pgTable, serial, varchar, integer, date, text } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const employeeMovements = pgTable('employee_movements', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id',{length:20}).notNull().references(() => employees.employeeId),
  fromLocation: varchar('from_location', { length: 100 }).notNull(),
  toLocation: varchar('to_location', { length: 100 }).notNull(),
  movedOn: date('moved_on').notNull(),
  reason: text('reason').notNull(),
});
