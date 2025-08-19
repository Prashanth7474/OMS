import { date, integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const roadmaps = pgTable("roadmaps", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  goal: varchar("goal", { length: 255 }).notNull(),
  targetDate: date("target_date"),
  priority: varchar("priority", { length: 50 }),
});
