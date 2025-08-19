import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { expenses } from "./expenses";
import { employees } from "../employees/employee";

export const expenseApprovals = pgTable("expense_approvals", {
  id: serial("id").primaryKey(),

  expenseId: integer("expense_id")
    .notNull()
    .references(() => expenses.id, { onDelete: 'cascade' }),

  approvedById: varchar("approved_by_id", { length: 10 })
    .notNull()
    .references(() => employees.employeeId, { onDelete: 'set null' }),

  approvedAt: timestamp("approved_at", { withTimezone: true }).defaultNow(),

  status: text("status").default("approved"), // expected: "approved" | "rejected" | "pending"
});
