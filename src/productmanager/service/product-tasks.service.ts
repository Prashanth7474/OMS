import { Injectable, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { productTasks } from "src/database/schemas/product manager/product_tasks";

@Injectable()
export class ProductTasksService {
  async create(data: any) {
    try {
      const result = await db.insert(productTasks).values(data).returning();
      return {
        message: 'Product task created successfully',
        data: result[0],
        httpCode: HttpStatus.CREATED
      };
    } catch (error) {
      console.error(error);
      throw new Error('Failed to create product task');
    }
  }

  async getAll() {
    try {
      return await db.select().from(productTasks);
    } catch (error) {
      throw new Error('Failed to fetch product tasks');
    }
  }

  async getById(id: number) {
    try {
      const result = await db.select().from(productTasks).where(eq(productTasks.id, id)).limit(1);
      if (!result.length) throw new Error('Product task not found');
      return result[0];
    } catch (error) {
      throw error;
    }
  }

  async update(id: number, data: any) {
    try {
      const updated = await db.update(productTasks).set(data).where(eq(productTasks.id, id)).returning();
      return {
        message: 'Task updated successfully',
        data: updated[0],
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to update product task');
    }
  }

  async remove(id: number) {
    try {
      await db.delete(productTasks).where(eq(productTasks.id, id));
      return {
        message: 'Task deleted successfully',
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to delete product task');
    }
  }
}
