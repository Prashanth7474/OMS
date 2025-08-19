import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const productSchedules = pgTable("product_schedules", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  scheduleTitle: varchar("schedule_title", { length: 255 }).notNull(),
  startTime: timestamp("start_time", { withTimezone: true }).notNull(),
  endTime: timestamp("end_time", { withTimezone: true }).notNull(),
  status: varchar("status", { length: 50 }).default("Scheduled").notNull(), // Enforce default and required
});
