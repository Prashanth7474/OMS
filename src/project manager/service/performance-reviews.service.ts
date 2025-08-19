import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq, isNull } from "drizzle-orm";
import { performanceReviews } from "src/database/schemas/hr manager/performance_reviews";

@Injectable()
export class PerformanceReviewsService {
  async create(data: any, user: any) {
    const result = await db.insert(performanceReviews).values({
      ...data,
      createdBy: user.id,
    }).returning();
    return {
      statusCode: 201,
      message: "Performance review created",
      data: result[0],
    };
  }

  async findAll() {
    return await db.select().from(performanceReviews).where(isNull(performanceReviews.deletedAt));
  }

  async findById(reviewId: number) {
    const result = await db.select().from(performanceReviews).where(eq(performanceReviews.reviewId, reviewId)).limit(1);
    if (!result.length) throw new NotFoundException("Review not found");
    return result[0];
  }

  async update(reviewId: number, data: any, user: any) {
    const updated = await db.update(performanceReviews)
      .set({ ...data, updatedBy: user.id, updatedAt: new Date() })
      .where(eq(performanceReviews.reviewId, reviewId))
      .returning();

    return {
      statusCode: 200,
      message: "Review updated",
      data: updated[0],
    };
  }

  async softDelete(reviewId: number, user: any) {
    await db.update(performanceReviews)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(performanceReviews.reviewId, reviewId));
    return {
      statusCode: 200,
      message: "Review deleted",
    };
  }
}
