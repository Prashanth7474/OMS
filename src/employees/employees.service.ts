import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { db } from 'src/database/db.connection';
import { employees } from 'src/database/schemas/employees/employee';
import { generateNextEmployeeId } from 'src/utils/employee-id.generator';

@Injectable()
export class EmployeesService {
  async create(data: any) {
    const empId = await generateNextEmployeeId();
    const hashedPassword = await bcrypt.hash(data.passwordHash, 10);
    return await db
      .insert(employees)
      .values({ ...data, employeeId: empId, passwordHash: hashedPassword })
      .returning();
  }
  async getAll() {
    return await db.select().from(employees);
  }
  async getMe(id: string) {
    const me = await db
      .select()
      .from(employees)
      .where(eq(employees.employeeId, id));
    return me;
  }
}
