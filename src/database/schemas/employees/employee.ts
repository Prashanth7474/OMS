import { pgTable, varchar, text, integer, date, timestamp, serial } from "drizzle-orm/pg-core";
import { roles } from "./role";
import { departments } from "./departments";
import { designations } from "./designations";

export const employees = pgTable('employees', {
  employeeId: varchar('employee_id', { length: 10 }).primaryKey(), // e.g., CAML0001
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  username: varchar('username', { length: 100 }).notNull(),
  email: varchar('email', { length: 100 }).unique().notNull(),
  phone: varchar('phone', { length: 15 }),
  
  passwordHash: text('password_hash').notNull(),

  roleId: integer('role_id').references(() => roles.roleId).notNull(),
  departmentId: integer('department_id').references(() => departments.departmentId),
  designationId: integer('designation_id').references(() => designations.designationId),

  doj: date('doj'),
  status: varchar('status', { length: 20 }).default('active'),
  profilePhoto: text('profile_photo'),

  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const employeeCodeTracker = pgTable('employee_code_tracker', {
  id: serial('id').primaryKey(), // auto-increments safely for concurrency
});
