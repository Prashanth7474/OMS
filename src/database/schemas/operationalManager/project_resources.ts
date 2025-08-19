import { pgTable, serial, integer, text, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';
// import { projects } from '../projects/projects'; // assuming this exists

export const projectResources = pgTable('project_resources', {
  id: serial('id').primaryKey(),
//   projectId: integer('project_id').notNull().references(() => projects.projectId),
  resourceType: varchar('resource_type', { length: 100 }).notNull(),
  description: text('description'),
  quantity: integer('quantity').notNull(),
  allocatedBy: varchar('allocated_by',{length:20}).notNull().references(() => employees.employeeId),
});
