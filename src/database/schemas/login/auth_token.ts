import { pgTable, serial, varchar, text, timestamp, boolean } from "drizzle-orm/pg-core";
import { employees } from "../employees/employee";

export const authTokens = pgTable('auth_tokens', {
  id: serial('id').primaryKey(),

  employeeId: varchar('employee_id', { length: 10 }).references(() => employees.employeeId).notNull(),

  type: varchar('type', { length: 30 }).notNull(), 
  // e.g., 'password_reset', 'otp_login', 'email_verification'

  token: text('token').notNull(), // hashed or plain OTP/token
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  isUsed: boolean('is_used').default(false),

  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});
