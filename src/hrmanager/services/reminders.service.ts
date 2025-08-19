import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { reminders } from 'src/database/schemas/hr manager/reminders';
import { eq } from 'drizzle-orm';

@Injectable()
export class RemindersService {
  async create(data: any) {
    const result = await db.insert(reminders).values(data).returning();
    return { message: 'Reminder created', data: result[0] };
  }

  async findAll() {
    return await db.select().from(reminders);
  }

  async findById(id: number) {
    const result = await db.select().from(reminders).where(eq(reminders.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Reminder not found');
    return result[0];
  }

  async update(id: number, updates: any) {
    await this.findById(id);
    const result = await db.update(reminders).set(updates).where(eq(reminders.id, id)).returning();
    return { message: 'Reminder updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db.delete(reminders).where(eq(reminders.id, id)).returning();
    if (!result.length) throw new NotFoundException('Reminder not found');
    return { message: 'Reminder deleted' };
  }
}
