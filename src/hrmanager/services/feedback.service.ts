import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { feedbacks } from 'src/database/schemas/hr manager/feedbacks';
import { eq } from 'drizzle-orm';

@Injectable()
export class FeedbacksService {
  async create(data: any) {
    const result = await db.insert(feedbacks).values(data).returning();
    return {
      message: 'Feedback submitted',
      data: result[0],
    };
  }

  async findAll() {
    return await db.select().from(feedbacks);
  }

  async findById(id: number) {
    const result = await db
      .select()
      .from(feedbacks)
      .where(eq(feedbacks.id, id))
      .limit(1);

    if (!result.length) throw new NotFoundException('Feedback not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const result = await db
      .update(feedbacks)
      .set(data)
      .where(eq(feedbacks.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Feedback not found');
    return {
      message: 'Feedback updated',
      data: result[0],
    };
  }

  async delete(id: number) {
    const result = await db
      .delete(feedbacks)
      .where(eq(feedbacks.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Feedback not found');
    return { message: 'Feedback deleted' };
  }
}
