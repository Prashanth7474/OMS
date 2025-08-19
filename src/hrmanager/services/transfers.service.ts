import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { employeeTransfers } from 'src/database/schemas/hr manager/employee_transfers';
import { eq } from 'drizzle-orm';

@Injectable()
export class EmployeeTransfersService {
  async create(data: any) {
    const created = await db.insert(employeeTransfers).values(data).returning();
    return {
      message: 'Transfer record created',
      data: created[0],
    };
  }

  async findAll() {
    return await db.select().from(employeeTransfers);
  }

  async findById(id: number) {
    const record = await db
      .select()
      .from(employeeTransfers)
      .where(eq(employeeTransfers.id, id))
      .limit(1);

    if (!record.length) throw new NotFoundException('Transfer not found');
    return record[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(employeeTransfers)
      .set(data)
      .where(eq(employeeTransfers.id, id))
      .returning();

    if (!updated.length) throw new NotFoundException('Transfer not found');

    return {
      message: 'Transfer updated',
      data: updated[0],
    };
  }

  async delete(id: number) {
    const deleted = await db
      .delete(employeeTransfers)
      .where(eq(employeeTransfers.id, id))
      .returning();

    if (!deleted.length) throw new NotFoundException('Transfer not found');

    return { message: 'Transfer deleted' };
  }
}
