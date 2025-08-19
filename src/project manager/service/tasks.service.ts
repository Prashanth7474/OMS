import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq, isNull } from "drizzle-orm";
import { tasks } from "src/database/schemas/project manager/tasks";

@Injectable()
export class TasksService {
  async create(data: any, user: any) {
    const result = await db.insert(tasks).values({
      ...data,
      createdBy: user.id,
    }).returning();
    return {
      statusCode: 201,
      message: "Task created",
      data: result[0],
    };
  }

  async findAll() {
    return await db.select().from(tasks).where(isNull(tasks.deletedAt));
  }

  async findById(taskId: number) {
    const task = await db.select().from(tasks).where(eq(tasks.taskId, taskId)).limit(1);
    if (!task.length) throw new NotFoundException("Task not found");
    return task[0];
  }

  async update(taskId: number, data: any, user: any) {
    const updated = await db.update(tasks)
      .set({
        ...data,
        updatedBy: user.id,
        updatedAt: new Date(),
      })
      .where(eq(tasks.taskId, taskId))
      .returning();

    return {
      statusCode: 200,
      message: "Task updated",
      data: updated[0],
    };
  }

  async softDelete(taskId: number, user: any) {
    await db.update(tasks)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(tasks.taskId, taskId));
    return {
      statusCode: 200,
      message: "Task deleted",
    };
  }
}
