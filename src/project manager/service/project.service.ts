import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq, isNull } from "drizzle-orm";
import { projects } from "src/database/schemas/project manager/projects";

@Injectable()
export class ProjectService {
  async create(data: any, user: any) {
    const result = await db.insert(projects).values({
      ...data,
      createdBy: user.id,
    }).returning();
    return { statusCode: 201, message: "Project created", data: result[0] };
  }

  async findAll() {
    return await db.select().from(projects).where(isNull(projects.deletedAt));
  }

  async findOne(id: number) {
    const result = await db.select().from(projects).where(eq(projects.projectId, id)).limit(1);
    if (!result.length) throw new NotFoundException("Project not found");
    return result[0];
  }

  async update(id: number, data: any, user: any) {
    const updated = await db.update(projects)
      .set({ ...data, updatedBy: user.id, updatedAt: new Date() })
      .where(eq(projects.projectId, id))
      .returning();
    return { statusCode: 200, message: "Project updated", data: updated[0] };
  }

  async softDelete(id: number, user: any) {
    await db.update(projects)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(projects.projectId, id));
    return { statusCode: 200, message: "Project deleted successfully" };
  }
}
