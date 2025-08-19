import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq, isNull } from "drizzle-orm";
import { projectDocuments } from "src/database/schemas/project manager/projectDocuments";

@Injectable()
export class ProjectDocumentsService {
  async create(data: any, user: any) {
    const doc = await db.insert(projectDocuments).values({
      ...data,
      uploadedBy: user.id,
      createdBy: user.id,
    }).returning();

    return { statusCode: 201, message: "Document uploaded", data: doc[0] };
  }

  async findAll() {
    return await db.select().from(projectDocuments).where(isNull(projectDocuments.deletedAt));
  }

  async findOne(id: number) {
    const result = await db.select().from(projectDocuments).where(eq(projectDocuments.documentId, id)).limit(1);
    if (!result.length) throw new NotFoundException("Document not found");
    return result[0];
  }

  async update(id: number, data: any, user: any) {
    const updated = await db.update(projectDocuments)
      .set({ ...data, updatedBy: user.id })
      .where(eq(projectDocuments.documentId, id))
      .returning();
    return { statusCode: 200, message: "Document updated", data: updated[0] };
  }

  async softDelete(id: number, user: any) {
    await db.update(projectDocuments)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(projectDocuments.documentId, id));
    return { statusCode: 200, message: "Document deleted successfully" };
  }
}
