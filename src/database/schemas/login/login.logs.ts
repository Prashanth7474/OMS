// src/database/schemas/login/loginLogs.ts

import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const loginLogs = pgTable('login_logs', {
  logId: serial('log_id').primaryKey(),

  userId: varchar('user_id', { length: 10 })  // CAML0001 format
    .references(() => employees.employeeId)
    .notNull(),

  loginTime: timestamp('login_time', { withTimezone: true })
    .defaultNow(),

  logoutTime: timestamp('logout_time', { withTimezone: true }),

  ipAddress: varchar('ip_address', { length: 45 }),

  userAgent: text('user_agent'),
});
