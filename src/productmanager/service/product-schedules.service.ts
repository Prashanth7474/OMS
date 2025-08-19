import { Injectable, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { productSchedules } from "src/database/schemas/product manager/product_schedules";

@Injectable()
export class ProductSchedulesService {
  async create(data: any) {
    try {
      const result = await db.insert(productSchedules).values(data).returning();
      return {
        message: 'Product schedule created successfully',
        data: result[0],
        httpCode: HttpStatus.CREATED
      };
    } catch (error) {
      console.error(error);
      throw new Error('Failed to create product schedule');
    }
  }

  async getAll() {
    try {
      return await db.select().from(productSchedules);
    } catch (error) {
      throw new Error('Failed to fetch product schedules');
    }
  }

  async getById(id: number) {
    try {
      const result = await db.select().from(productSchedules).where(eq(productSchedules.id, id)).limit(1);
      if (!result.length) throw new Error('Product schedule not found');
      return result[0];
    } catch (error) {
      throw error;
    }
  }

  async update(id: number, data: any) {
    try {
      const updated = await db.update(productSchedules).set(data).where(eq(productSchedules.id, id)).returning();
      return {
        message: 'Schedule updated successfully',
        data: updated[0],
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to update schedule');
    }
  }

  async remove(id: number) {
    try {
      await db.delete(productSchedules).where(eq(productSchedules.id, id));
      return {
        message: 'Schedule deleted successfully',
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to delete schedule');
    }
  }
}
