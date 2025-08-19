import { Injectable, HttpException, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq } from "drizzle-orm";
import { userFeedbacks } from "src/database/schemas/product manager/user_feedbacks";

@Injectable()
export class UserFeedbacksService {
  async create(data: any) {
    const result = await db.insert(userFeedbacks).values(data).returning();
    return {
      message: "Feedback submitted successfully",
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAll() {
    return await db.select().from(userFeedbacks);
  }

  async getById(id: number) {
    const result = await db
      .select()
      .from(userFeedbacks)
      .where(eq(userFeedbacks.id, id));
    if (!result.length) throw new HttpException("Feedback not found", 404);
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(userFeedbacks)
      .set(data)
      .where(eq(userFeedbacks.id, id))
      .returning();
    return {
      message: "Feedback updated",
      data: updated[0],
    };
  }

  async delete(id: number) {
    await db.delete(userFeedbacks).where(eq(userFeedbacks.id, id));
    return {
      message: "Feedback deleted",
      httpCode: HttpStatus.OK,
    };
  }
}
