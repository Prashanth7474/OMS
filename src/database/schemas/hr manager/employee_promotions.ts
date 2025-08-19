import { pgTable, serial, varchar, text, date } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const employeePromotions = pgTable('employee_promotions', {
  id: serial('id').primaryKey(),
  employeeId: varchar('employee_id', { length: 10 }).notNull().references(() => employees.employeeId, { onDelete: 'cascade' }),
  promotedBy: varchar('promoted_by', { length: 10 }).notNull().references(() => employees.employeeId),
  newRole: varchar('new_role', { length: 100 }).notNull(),
  promotionDate: date('promotion_date').notNull(),
  remarks: text('remarks'),
});
