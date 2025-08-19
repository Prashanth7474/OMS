import { Injectable, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { productDocuments } from "src/database/schemas/product manager/product_documents";

@Injectable()
export class ProductDocumentsService {
  async create(data: any) {
    try {
      const result = await db.insert(productDocuments).values(data).returning();
      return {
        message: 'Product document uploaded successfully',
        data: result[0],
        httpCode: HttpStatus.CREATED
      };
    } catch (error) {
      console.error(error);
      throw new Error('Failed to upload document');
    }
  }

  async getAll() {
    try {
      return await db.select().from(productDocuments);
    } catch (error) {
      throw new Error('Failed to fetch documents');
    }
  }

  async getById(id: number) {
    try {
      const result = await db.select().from(productDocuments).where(eq(productDocuments.id, id)).limit(1);
      if (!result.length) throw new Error('Document not found');
      return result[0];
    } catch (error) {
      throw error;
    }
  }

  async update(id: number, data: any) {
    try {
      const updated = await db.update(productDocuments).set(data).where(eq(productDocuments.id, id)).returning();
      return {
        message: 'Document updated successfully',
        data: updated[0],
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to update document');
    }
  }

  async remove(id: number) {
    try {
      await db.delete(productDocuments).where(eq(productDocuments.id, id));
      return {
        message: 'Document deleted successfully',
        httpCode: HttpStatus.OK
      };
    } catch (error) {
      throw new Error('Failed to delete document');
    }
  }
}
