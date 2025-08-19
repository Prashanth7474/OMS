import { Injectable, NotFoundException, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { employeePromotions } from 'src/database/schemas/hr manager/employee_promotions';
import { eq } from 'drizzle-orm';

@Injectable()
export class EmployeePromotionsService {
  async create(data: any) {
    const inserted = await db.insert(employeePromotions).values(data).returning();
    return {
      message: 'Promotion record created',
      data: inserted[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(employeePromotions);
  }

  async findById(id: number) {
    const promo = await db.select().from(employeePromotions).where(eq(employeePromotions.id, id)).limit(1);
    if (!promo.length) throw new NotFoundException('Promotion not found');
    return promo[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(employeePromotions).set(data).where(eq(employeePromotions.id, id)).returning();
    if (!updated.length) throw new NotFoundException('Promotion not found');
    return {
      message: 'Promotion updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    const deleted = await db.delete(employeePromotions).where(eq(employeePromotions.id, id)).returning();
    if (!deleted.length) throw new NotFoundException('Promotion not found');
    return {
      message: 'Promotion deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
