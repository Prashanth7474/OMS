import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { employeeMovements } from 'src/database/schemas/operationalManager/employee_movements';
import { eq } from 'drizzle-orm';

@Injectable()
export class EmployeeMovementsService {
  async createMovement(data: any) {
    const result = await db.insert(employeeMovements).values(data).returning();
    return {
      message: 'Movement record created',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllMovements() {
    return await db.select().from(employeeMovements);
  }

  async getMovementById(id: number) {
    const result = await db.select().from(employeeMovements).where(eq(employeeMovements.id, id)).limit(1);
    if (!result.length) throw new Error('Movement not found');
    return result[0];
  }

  async updateMovement(id: number, data: any) {
    const updated = await db.update(employeeMovements).set(data).where(eq(employeeMovements.id, id)).returning();
    return {
      message: 'Movement record updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteMovement(id: number) {
    await db.delete(employeeMovements).where(eq(employeeMovements.id, id));
    return {
      message: 'Movement record deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
