import { pgTable, serial, varchar, text, date, integer } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const facilityBooking = pgTable('facility_booking', {
  id: serial('id').primaryKey(),
  facilityName: varchar('facility_name', { length: 100 }).notNull(),
  bookedBy: varchar('booked_by',{length:20}).notNull().references(() => employees.employeeId),
  date: date('date').notNull(),
  timeSlot: varchar('time_slot', { length: 50 }).notNull(),
  purpose: text('purpose').notNull(),
});
