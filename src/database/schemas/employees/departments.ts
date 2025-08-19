import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";

export const departments = pgTable('departments', {
  departmentId: serial('department_id').primaryKey(),
  name: varchar('name', { length: 100 }).unique().notNull(),
  description: text('description'),
});
