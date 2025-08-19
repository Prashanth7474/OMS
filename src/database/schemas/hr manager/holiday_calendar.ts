import { pgTable, serial, varchar, date, text } from 'drizzle-orm/pg-core';

export const holidayCalendar = pgTable('holiday_calendar', {
  id: serial('id').primaryKey(),
  holidayName: varchar('holiday_name', { length: 100 }).notNull(),
  holidayDate: date('holiday_date').notNull(),
  description: text("description"),
});
