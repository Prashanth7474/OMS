import { date, integer, pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";
import { employees } from "../employees/employee";

export const productTasks = pgTable("product_tasks", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(),
  assignedTo: varchar("assigned_to").references(() => employees.employeeId).notNull(),
  deadline: date("deadline").notNull(),
});
