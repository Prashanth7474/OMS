import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { projects } from "./projects";
import { employees } from "../employees/employee";

export const projectUpdates = pgTable("project_updates", {
  updateId: serial("update_id").primaryKey(),

  projectId: integer("project_id")
    .notNull()
    .references(() => projects.projectId, { onDelete: "cascade" }),

  updateType: varchar("update_type", { length: 50 }),
  updateTitle: varchar("update_title", { length: 100 }),
  updateMessage: text("update_message").notNull(),

  updatedBy: varchar("updated_by")
    .notNull()
    .references(() => employees.employeeId),

  updatedAt: timestamp("updated_at").defaultNow(),

  // ✅ Audit + soft delete
  createdBy: varchar("created_by").references(() => employees.employeeId),
  deletedAt: timestamp("deleted_at"),
});
