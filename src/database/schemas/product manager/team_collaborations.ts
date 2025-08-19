import { integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";
import { employees } from "../employees/employee";

export const teamCollaborations = pgTable("team_collaborations", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id).notNull(),
  employeeId: varchar("employee_id", { length: 10 }).references(() => employees.employeeId),
  roleInTeam: varchar("role_in_team", { length: 100 }),
});
