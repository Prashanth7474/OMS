import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';
import { projects } from './projects';
import { employees } from '../employees/employee';

export const projectDocuments = pgTable('project_documents', {
  documentId: serial('document_id').primaryKey(),

  projectId: integer('project_id')
    .notNull()
    .references(() => projects.projectId, { onDelete: 'cascade' }),

  title: varchar('title', { length: 100 }).notNull(),
  fileUrl: text('file_url').notNull(),
  fileType: varchar('file_type', { length: 50 }),
  fileSize: integer('file_size'),
  originalName: varchar('original_name', { length: 100 }),

  uploadedBy: varchar('uploaded_by')
    .notNull()
    .references(() => employees.employeeId),

  uploadedAt: timestamp('uploaded_at').defaultNow(),

  // ✅ Audit + Soft Delete fields
  createdBy: varchar('created_by').references(() => employees.employeeId),
  updatedBy: varchar('updated_by').references(() => employees.employeeId),
  deletedAt: timestamp('deleted_at'),
});
