import { Injectable, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { roadmaps } from "src/database/schemas/product manager/roadmaps";

@Injectable()
export class RoadmapsService {
  async create(data: any) {
    const result = await db.insert(roadmaps).values(data).returning();
    return {
      message: "Roadmap created successfully",
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAll() {
    return await db.select().from(roadmaps);
  }

  async getById(id: number) {
    const result = await db
      .select()
      .from(roadmaps)
      .where(eq(roadmaps.id, id))
      .limit(1);
    if (!result.length) throw new Error("Roadmap not found");
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(roadmaps)
      .set(data)
      .where(eq(roadmaps.id, id))
      .returning();
    return {
      message: "Roadmap updated successfully",
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async remove(id: number) {
    await db.delete(roadmaps).where(eq(roadmaps.id, id));
    return {
      message: "Roadmap deleted successfully",
      httpCode: HttpStatus.OK,
    };
  }
}
