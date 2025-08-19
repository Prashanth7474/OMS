import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { notices } from 'src/database/schemas/hr manager/notices';
import { eq } from 'drizzle-orm';

@Injectable()
export class NoticesService {
  async create(data: any) {
    const result = await db.insert(notices).values(data).returning();
    return { message: 'Notice published', data: result[0] };
  }

  async findAll() {
    return await db.select().from(notices);
  }

  async findById(id: number) {
    const result = await db.select().from(notices).where(eq(notices.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Notice not found');
    return result[0];
  }

  async update(id: number, updates: any) {
    const result = await db.update(notices).set(updates).where(eq(notices.id, id)).returning();
    if (!result.length) throw new NotFoundException('Notice not found');
    return { message: 'Notice updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db.delete(notices).where(eq(notices.id, id)).returning();
    if (!result.length) throw new NotFoundException('Notice not found');
    return { message: 'Notice deleted' };
  }
}
