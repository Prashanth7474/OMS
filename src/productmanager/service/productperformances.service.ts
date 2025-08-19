import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { productPerformance } from "src/database/schemas/product manager/product_performance";

@Injectable()
export class ProductPerformanceService {
  async create(data: any) {
    const result = await db.insert(productPerformance).values(data).returning();
    return {
      message: "Performance metric recorded successfully",
      data: result[0],
    };
  }

  async getAll() {
    return await db.select().from(productPerformance);
  }

  async getById(id: number) {
    const result = await db
      .select()
      .from(productPerformance)
      .where(eq(productPerformance.id, id));

    if (!result.length) throw new NotFoundException("Metric not found");
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(productPerformance)
      .set(data)
      .where(eq(productPerformance.id, id))
      .returning();

    if (!updated.length) throw new NotFoundException("Metric not found");
    return {
      message: "Metric updated",
      data: updated[0],
    };
  }

  async delete(id: number) {
    await db.delete(productPerformance).where(eq(productPerformance.id, id));
    return {
      message: "Metric deleted",
    };
  }
}