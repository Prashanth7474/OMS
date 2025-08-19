import { date, integer, pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const productVersions = pgTable("product_versions", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  versionName: varchar("version_name", { length: 100 }).notNull(),
  releaseDate: date("release_date").notNull(),
  changelog: text("changelog").notNull(),
});
