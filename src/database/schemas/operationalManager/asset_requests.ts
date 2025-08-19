
import { pgTable, serial, varchar, text, timestamp, integer } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const assetRequests = pgTable('asset_requests', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id',{length:20}).notNull().references(() => employees.employeeId),
  assetName: varchar('asset_name', { length: 100 }).notNull(), // optionally replace with FK to assets table
  reason: text('reason').notNull(),
  requestDate: timestamp('request_date', { withTimezone: true }).defaultNow(),
  status: varchar('status', { length: 50 }).default('Pending'),
});



//  Optional Improvement: If you want to reference real asset IDs:

// import { assets } from './assets';
// assetId: integer('asset_id').references(() => assets.assetId)