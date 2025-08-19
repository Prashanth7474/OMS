import { pgTable, serial, timestamp, varchar, integer } from 'drizzle-orm/pg-core';
import { jobApplications } from './job_applications';
import { employees } from '../employees/employee';

export const interviews = pgTable('interviews', {
  id: serial('id').primaryKey(),
  applicationId: integer('application_id').notNull().references(() => jobApplications.id, { onDelete: 'cascade' }),
  scheduledBy: varchar('scheduled_by', { length: 10 }).notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  scheduledAt: timestamp('scheduled_at').notNull(),
  modeOfInterview: varchar('mode_of_interview', { length: 50 }).notNull(), // e.g. Online, Offline, Telephonic, etc.
});
