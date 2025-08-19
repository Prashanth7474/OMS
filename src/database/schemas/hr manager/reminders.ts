import { pgTable, serial, varchar, date, text } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const reminders = pgTable("reminders", {
  id: serial("id").primaryKey(),

  title: varchar("title", { length: 255 }).notNull(),

  reminderDate: date("reminder_date").notNull(), // e.g., 2025-08-01

  createdBy: varchar("created_by")
    .references(() => employees.employeeId)
    .notNull(), // Who set the reminder

  note: text("note"), // Additional detail or instruction
});
