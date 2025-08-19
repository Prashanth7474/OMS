import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  date,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { projects } from './projects';
import { employees } from '../employees/employee';

export const taskStatusEnum = pgEnum("task_status", ["ToDo", "InProgress", "Review", "Done"]);
export const priorityEnum = pgEnum("priority", ["Low", "Medium", "High"]);

export const tasks = pgTable("project_tasks", {
  taskId: serial("task_id").primaryKey(),

  projectId: integer("project_id")
    .notNull()
    .references(() => projects.projectId, { onDelete: "cascade" }),

  title: varchar("title", { length: 100 }).notNull(),
  description: text("description"),
  deadline: date("deadline"),

  status: taskStatusEnum("status").default("ToDo"),
  priority: priorityEnum("priority").default("Medium"),

  createdBy: varchar("created_by").references(() => employees.employeeId),
  updatedBy: varchar("updated_by").references(() => employees.employeeId),
  deletedAt: timestamp("deleted_at"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
