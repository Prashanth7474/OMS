import { pgTable, serial, integer, varchar, timestamp, text } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';
import { tasks } from '../project manager/tasks';
// import { tasks } from '../projects/tasks'; // assuming tasks schema exists

export const taskOperations = pgTable('task_operations', {
  id: serial('id').primaryKey(),
  taskId: integer('task_id').notNull().references(() => tasks.taskId),
  operationType: varchar('operation_type', { length: 50 }).notNull(),
  operatedBy: varchar('operated_by',{length:10}).notNull().references(() => employees.employeeId),
  timestamp: timestamp('timestamp', { withTimezone: true }).defaultNow(),
  remarks: text('remarks'),
});
