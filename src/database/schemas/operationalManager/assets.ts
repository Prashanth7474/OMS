import { pgTable, serial, varchar, text, integer, date } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const assets = pgTable('assets', {
  assetId: serial('asset_id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  assignedTo: varchar('assigned_to',{length:20}).references(() => employees.employeeId),
  conditionStatus: varchar('condition_status', { length: 50 }).default('Good'),
  acquiredDate: date('acquired_date'),
});
