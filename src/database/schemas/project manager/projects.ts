import {
  date,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { employees } from "../employees/employee";

export const statusEnum = pgEnum("status", ["Planned", "InProgress", "Completed", "OnHold"]);

export const projects = pgTable("projects", {
  projectId: serial("project_id").primaryKey(),

  projectName: varchar("project_name", { length: 100 }).unique().notNull(),
  overview: text("overview"),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  status: statusEnum("status").default("Planned"),
  budget: integer("budget"),
  clientName: varchar("client_name", { length: 100 }),

  managerId: varchar("manager_id").references(() => employees.employeeId).notNull(),
  teamLeadId: varchar("team_lead_id").references(() => employees.employeeId).notNull(),
  teamSize: integer("team_size").notNull(),

  createdBy: varchar("created_by").references(() => employees.employeeId),
  updatedBy: varchar("updated_by").references(() => employees.employeeId),
  deletedAt: timestamp("deleted_at"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
