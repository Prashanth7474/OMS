import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';

export const vendors = pgTable('vendors', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  contactInfo: text('contact_info'),
  serviceType: varchar('service_type', { length: 100 }),
  addedOn: timestamp('added_on', { withTimezone: true }).defaultNow(),
});
