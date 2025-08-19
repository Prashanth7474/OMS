import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";

export const designations = pgTable('designations', {
  designationId: serial('designation_id').primaryKey(),
  title: varchar('title', { length: 100 }).unique().notNull(),
  description: text('description'),
});
