// services/task-operations.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { taskOperations } from 'src/database/schemas/operationalManager/task_operations';
import { eq } from 'drizzle-orm';

@Injectable()
export class TaskOperationsService {
  async create(data: any) {
    const result = await db.insert(taskOperations).values(data).returning();
    return {
      message: 'Task operation logged',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAll() {
    return await db.select().from(taskOperations);
  }

  async getById(id: number) {
    const result = await db.select().from(taskOperations).where(eq(taskOperations.id, id)).limit(1);
    if (!result.length) throw new Error('Task operation not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(taskOperations).set(data).where(eq(taskOperations.id, id)).returning();
    return {
      message: 'Task operation updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    await db.delete(taskOperations).where(eq(taskOperations.id, id));
    return {
      message: 'Task operation deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
