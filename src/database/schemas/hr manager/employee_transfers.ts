import { pgTable, serial, integer, text, date, varchar } from "drizzle-orm/pg-core";
import { employees } from "../employees/employee";
import { branches } from "../branch/branches";
import { departments } from "../employees/departments";

export const employeeTransfers = pgTable("employee_transfers", {
  id: serial("id").primaryKey(),

  employeeId: varchar("employee_id", { length: 10 })
    .notNull()
    .references(() => employees.employeeId, { onDelete: 'cascade' }),

  fromBranchId: integer("from_branch_id")
    .notNull()
    .references(() => branches.branchId),

  toBranchId: integer("to_branch_id")
    .notNull()
    .references(() => branches.branchId),

  fromDepartmentId: integer("from_department_id")
    .notNull()
    .references(() => departments.departmentId),

  toDepartmentId: integer("to_department_id")
    .notNull()
    .references(() => departments.departmentId),

  transferDate: date("transfer_date").notNull(),

  reason: text("reason"),
});
