import { pgTable, serial, varchar, time, integer } from 'drizzle-orm/pg-core';
import { employees } from '../employees/employee';

export const transportSchedules = pgTable('transport_schedules', {
  id: serial('id').primaryKey(),
  vehicleNumber: varchar('vehicle_number', { length: 50 }).notNull(),
  driverName: varchar('driver_name', { length: 100 }).notNull(),
  route: varchar('route', { length: 100 }).notNull(),
  pickupTime: varchar('pickup_time', { length: 20 }).notNull(), // optional: use `time()` instead
  dropTime: varchar('drop_time', { length: 20 }).notNull(),
  assignedTo: varchar('assigned_to',{length:10}).notNull().references(() => employees.employeeId),
});
