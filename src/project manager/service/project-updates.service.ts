import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq, isNull } from "drizzle-orm";
import { projectUpdates } from "src/database/schemas/project manager/projectUpdates";

@Injectable()
export class ProjectUpdatesService {
  async create(data: any, user: any) {
    const update = await db.insert(projectUpdates).values({
      ...data,
      createdBy: user.id,
      updatedBy: user.id,
    }).returning();

    return {
      statusCode: 201,
      message: "Project update created",
      data: update[0],
    };
  }

  async findAll() {
    return await db.select().from(projectUpdates).where(isNull(projectUpdates.deletedAt));
  }

  async findOne(id: number) {
    const result = await db.select().from(projectUpdates).where(eq(projectUpdates.updateId, id)).limit(1);
    if (!result.length) throw new NotFoundException("Update not found");
    return result[0];
  }

  async update(id: number, data: any, user: any) {
    const updated = await db.update(projectUpdates)
      .set({ ...data, updatedBy: user.id, updatedAt: new Date() })
      .where(eq(projectUpdates.updateId, id))
      .returning();

    return {
      statusCode: 200,
      message: "Update modified",
      data: updated[0],
    };
  }

  async softDelete(id: number, user: any) {
    await db.update(projectUpdates)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(projectUpdates.updateId, id));
    return {
      statusCode: 200,
      message: "Update deleted",
    };
  }
}
