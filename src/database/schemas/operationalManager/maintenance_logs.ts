import { pgTable, serial, integer, text, date, varchar } from 'drizzle-orm/pg-core';
import { assets } from './assets';
import { employees } from '../employees/employee';

export const maintenanceLogs = pgTable('maintenance_logs', {
  id: serial('id').primaryKey(),
  assetId: integer('asset_id').notNull().references(() => assets.assetId),
  issue: text('issue').notNull(),
  resolvedBy: varchar('resolved_by',{length:20}).references(() => employees.employeeId), 
  resolvedDate: date('resolved_date'),
  notes: text('notes'),
});
