import {
  date,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { projects } from "./projects";
import { employees } from "../employees/employee";

export const performanceReviews = pgTable("project_performance_reviews", {
  reviewId: serial("review_id").primaryKey(),

  employeeId: varchar("employee_id")
    .notNull()
    .references(() => employees.employeeId, { onDelete: "cascade" }),

  reviewerId: varchar("reviewer_id")
    .notNull()
    .references(() => employees.employeeId, { onDelete: "cascade" }),

  projectId: integer("project_id")
    .notNull()
    .references(() => projects.projectId, { onDelete: "cascade" }),

  periodStart: date("period_start"),
  periodEnd: date("period_end"),
  rating: integer("rating").notNull(),
  comments: text("comments"),

  createdBy: varchar("created_by").references(() => employees.employeeId),
  updatedBy: varchar("updated_by").references(() => employees.employeeId),
  deletedAt: timestamp("deleted_at"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
