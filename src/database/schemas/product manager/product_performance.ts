import { integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const productPerformance = pgTable("product_performance", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  metricName: varchar("metric_name", { length: 100 }),
  metricValue: varchar("metric_value", { length: 100 }),
  recordedAt: timestamp("recorded_at", { withTimezone: true }).defaultNow(),
});
