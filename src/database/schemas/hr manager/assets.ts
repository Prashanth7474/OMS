import { pgTable, serial, varchar, text } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const assets = pgTable('assets', {
  assetId: serial('asset_id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  assignedTo: varchar('assigned_to', { length: 10 }).notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  conditionStatus: varchar('condition_status', { length: 50 }).default('Good').notNull(),
});
