import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";
import { employees } from "../employees/employee";

export const productDocuments = pgTable("product_documents", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  documentName: varchar("document_name", { length: 255 }).notNull(),
  uploadedBy: varchar("uploaded_by").references(() => employees.employeeId).notNull(),
  uploadDate: timestamp("upload_date", { withTimezone: true }).defaultNow(),
  documentPath: text("document_path").notNull(),
});
