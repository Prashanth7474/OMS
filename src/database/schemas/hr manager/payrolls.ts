import { pgTable, serial, integer, numeric, date, varchar } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const payrolls = pgTable("payrolls", {
  id: serial("id").primaryKey(),

  employeeId: varchar("employee_id")
    .references(() => employees.employeeId)
    .notNull(),

  baseSalary: numeric("base_salary", { precision: 10, scale: 2 }).notNull(),

  bonus: numeric("bonus", { precision: 10, scale: 2 }).default('0.00'),

  deductions: numeric("deductions", { precision: 10, scale: 2 }).default('0.00'),

  totalPayable: numeric("total_payable", { precision: 10, scale: 2 }),

  paidOn: date("paid_on").notNull(),
});
