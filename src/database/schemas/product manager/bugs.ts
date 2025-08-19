

import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";
import { employees } from "../employees/employee";

export const bugs = pgTable("bugs", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id),
  reportedBy: varchar("reported_by", { length: 10 }).notNull().references(() => employees.employeeId),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  severity: varchar("severity", { length: 20 }).notNull(), // e.g., low, medium, high
  status: varchar("status", { length: 30 }).default("Open"),
  reportedOn: timestamp("reported_on", { withTimezone: true }).defaultNow(),
});
