import { Injectable, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { productVersions } from "src/database/schemas/product manager/product_versions";

@Injectable()
export class ProductVersionsService {
  async create(data: any) {
    try {
      const result = await db.insert(productVersions).values(data).returning();
      return {
        message: 'Product version created successfully',
        data: result[0],
        httpCode: HttpStatus.CREATED
      };
    } catch (error) {
      console.error(error);
      throw new Error('Failed to create product version');
    }
  }

  async getAll() {
    try {
      return await db.select().from(productVersions);
    } catch (error) {
      throw new Error('Failed to fetch product versions');
    }
  }

  async getById(id: number) {
    try {
      const result = await db.select().from(productVersions).where(eq(productVersions.id, id)).limit(1);
      if (!result.length) throw new Error('Product version not found');
      return result[0];
    } catch (error) {
      throw error;
    }
  }

  async update(id: number, data: any) {
    try {
      const updated = await db.update(productVersions).set(data).where(eq(productVersions.id, id)).returning();
      return {
        message: 'Version updated successfully',
        data: updated[0],
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to update product version');
    }
  }

  async remove(id: number) {
    try {
      await db.delete(productVersions).where(eq(productVersions.id, id));
      return {
        message: 'Version deleted successfully',
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to delete product version');
    }
  }
}
