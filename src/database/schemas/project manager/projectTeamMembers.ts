import {
  pgTable,
  serial,
  integer,
  date,
  varchar,
  unique,
  timestamp,
} from 'drizzle-orm/pg-core';
import { projects } from './projects';
import { employees } from '../employees/employee';

export const projectTeamMembers = pgTable("project_team_members", {
  memberId: serial("member_id").primaryKey(),

  projectId: integer("project_id")
    .references(() => projects.projectId, { onDelete: "cascade" })
    .notNull(),

  employeeId: varchar("employee_id")
    .references(() => employees.employeeId, { onDelete: "cascade" })
    .notNull(),

  role: varchar("role", { length: 50 }).default("Developer"),
  joinedDate: date("joined_date").defaultNow(),

  reportingTo: varchar('reporting_to')
    .references(() => employees.employeeId)
    .notNull(),

  // ✅ Audit & soft delete fields
  createdBy: varchar("created_by").references(() => employees.employeeId),
  updatedBy: varchar("updated_by").references(() => employees.employeeId),
  deletedAt: timestamp("deleted_at"),
}, (table) => ({
  uniqueMember: unique().on(table.projectId, table.employeeId),
}));
