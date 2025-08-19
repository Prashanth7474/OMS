import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { interviews } from 'src/database/schemas/hr manager/interviews';
import { eq } from 'drizzle-orm';

@Injectable()
export class InterviewsService {
  async create(data: any) {
    const created = await db.insert(interviews).values(data).returning();
    return {
      message: 'Interview scheduled successfully',
      data: created[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(interviews);
  }

  async findById(id: number) {
    const result = await db.select().from(interviews).where(eq(interviews.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Interview not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(interviews).set(data).where(eq(interviews.id, id)).returning();
    if (!updated.length) throw new NotFoundException('Interview not found');
    return {
      message: 'Interview updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    const deleted = await db.delete(interviews).where(eq(interviews.id, id)).returning();
    if (!deleted.length) throw new NotFoundException('Interview not found');
    return {
      message: 'Interview deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
