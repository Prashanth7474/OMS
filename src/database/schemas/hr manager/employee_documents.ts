import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const employeeDocuments = pgTable('employee_documents', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id', { length: 10 }).notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  documentType: varchar('document_type', { length: 100 }).notNull(),
  filePath: text('file_path').notNull(),
  uploadedAt: timestamp('uploaded_at').defaultNow(),
});
