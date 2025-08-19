import { pgTable, serial, integer, varchar } from "drizzle-orm/pg-core";
import { employees } from "../employees/employee";
import { branches } from "./branches";



export const branchManagers = pgTable("branch_managers", {
  id: serial("id").primaryKey(),
  employeeId: varchar("employee_id").references(() => employees.employeeId).notNull(),
  branchId: integer("branch_id")
    .references(() => branches.branchId)
    .notNull()
    .unique(),
});
