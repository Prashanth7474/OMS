import { integer, pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const features = pgTable("features", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  status: varchar("status", { length: 50 }).default("planned"),
});
