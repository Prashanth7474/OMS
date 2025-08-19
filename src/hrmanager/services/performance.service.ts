import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { performanceReviews } from 'src/database/schemas/hr manager/performance_reviews';
import { eq } from 'drizzle-orm';

@Injectable()
export class PerformanceReviewsService {
  async create(data: any) {
    const result = await db.insert(performanceReviews)
      .values(data)
      .returning();
    return { message: 'Performance review submitted', data: result[0] };
  }

  async findAll() {
    return await db.select().from(performanceReviews);
  }

  async findById(id: number) {
    const result = await db.select().from(performanceReviews).where(eq(performanceReviews.reviewId, id)).limit(1);
    if (!result.length) throw new NotFoundException('Performance review not found');
    return result[0];
  }

  async update(id: number, updates: any) {
    await this.findById(id);
    const result = await db.update(performanceReviews)
      .set(updates)
      .where(eq(performanceReviews.reviewId, id))
      .returning();
    return { message: 'Performance review updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db.delete(performanceReviews)
      .where(eq(performanceReviews.reviewId, id))
      .returning();
    if (!result.length) throw new NotFoundException('Performance review not found');
    return { message: 'Performance review deleted' };
  }
}
