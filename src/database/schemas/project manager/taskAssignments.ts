import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  timestamp,
  unique,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { tasks } from './tasks';
import { employees } from '../employees/employee';

export const assignmentStatusEnum = pgEnum("assignment_status", [
  "Assigned",
  "InProgress",
  "Completed",
]);

export const taskAssignments = pgTable("project_task_assignments", {
  assignmentId: serial("assignment_id").primaryKey(),

  taskId: integer("task_id")
    .notNull()
    .references(() => tasks.taskId, { onDelete: "cascade" }),

  employeeId: varchar("employee_id")
    .notNull()
    .references(() => employees.employeeId, { onDelete: "cascade" }),

  status: assignmentStatusEnum("status").default("Assigned"),
  remarks: text("remarks"),
  estimatedHours: integer("estimated_hours"),
  actualHours: integer("actual_hours"),

  assignedBy: varchar("assigned_by").references(() => employees.employeeId).notNull(),
  assignedAt: timestamp("assigned_at").defaultNow(),

  createdBy: varchar("created_by").references(() => employees.employeeId),
  updatedBy: varchar("updated_by").references(() => employees.employeeId),
  deletedAt: timestamp("deleted_at"),
}, (table) => ({
  uniqueAssignment: unique().on(table.taskId, table.employeeId),
}));
