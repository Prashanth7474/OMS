import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const userFeedbacks = pgTable("user_feedbacks", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  feedbackBy: varchar("feedback_by", { length: 100 }),
  feedbackText: text("feedback_text"),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow(),
});
