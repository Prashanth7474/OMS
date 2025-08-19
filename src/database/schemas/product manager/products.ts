import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { employees } from "../employees/employee";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  managerId: varchar("manager_id", { length: 10 }).references(() => employees.employeeId), // must be Product Manager
  status: varchar("status", { length: 50 }).default("active"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
