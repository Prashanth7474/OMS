
// src/utils/employee-id.generator.ts
import { db } from '../database/db.connection';
import { employeeCodeTracker } from '../database/schemas/employees/employee';

export async function generateNextEmployeeId(): Promise<string> {
  const result = await db.insert(employeeCodeTracker).values({}).returning();
  const index = result[0].id;
  return await `CAML${String(index).padStart(4, '0')}`;
}


// export function generateEmployeeId(index: number): string {
//   return `CAML${index.toString().padStart(4, '0')}`; // CAML0001
// }
