import { pgTable, serial, varchar, text } from "drizzle-orm/pg-core";

export const branches = pgTable("branches", {
  branchId: serial("branch_id").primaryKey(),

  name: varchar("name", { length: 100 }).notNull().unique(), // e.g., "Hyderabad HQ", "Mumbai Office"
  code: varchar("code", { length: 10 }).notNull().unique(),  // e.g., "HYD01", "MUM01"
  
  address: text("address"),                                   // Full address text
  city: varchar("city", { length: 50 }),
  state: varchar("state", { length: 50 }),
  country: varchar("country", { length: 50 }).default("India"),
  zipCode: varchar("zip_code", { length: 10 }),

  contactNumber: varchar("contact_number", { length: 15 }),   // Optional branch-level phone
  email: varchar("email", { length: 100 }),                   // Optional branch admin email
});
