import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { resignations } from 'src/database/schemas/hr manager/resignations';
import { eq } from 'drizzle-orm';

@Injectable()
export class ResignationsService {
  async create(data: any) {
    const result = await db.insert(resignations).values(data).returning();
    return { message: 'Resignation submitted', data: result[0] };
  }

  async findAll() {
    return await db.select().from(resignations);
  }

  async findById(id: number) {
    const result = await db.select().from(resignations).where(eq(resignations.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Resignation not found');
    return result[0];
  }

  async update(id: number, updates: any) {
    await this.findById(id);
    const result = await db.update(resignations).set(updates).where(eq(resignations.id, id)).returning();
    return { message: 'Resignation updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db.delete(resignations).where(eq(resignations.id, id)).returning();
    if (!result.length) throw new NotFoundException('Resignation not found');
    return { message: 'Resignation deleted' };
  }
}
