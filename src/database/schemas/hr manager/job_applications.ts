import { pgTable, serial, varchar, timestamp, integer } from 'drizzle-orm/pg-core';
import { jobOpenings } from './job_openings';

export const jobApplications = pgTable('job_applications', {
  id: serial('id').primaryKey(),
  applicantName: varchar('applicant_name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  openingId: integer('opening_id').notNull().references(() => jobOpenings.id, { onDelete: 'cascade' }),
  appliedAt: timestamp('applied_at').defaultNow(),
  status: varchar("status", { length: 100 }).default("Pending").notNull(),
});
