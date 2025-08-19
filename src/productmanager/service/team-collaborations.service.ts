import { Injectable, HttpStatus } from "@nestjs/common";
import { db } from "src/database/db.connection";

import { eq } from "drizzle-orm";
import { teamCollaborations } from "src/database/schemas/product manager/team_collaborations";

@Injectable()
export class TeamCollaborationsService {
  async create(data: any) {
    const result = await db.insert(teamCollaborations).values(data).returning();
    return {
      message: "Team collaboration entry created successfully",
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAll() {
    return await db.select().from(teamCollaborations);
  }

  async getById(id: number) {
    const result = await db
      .select()
      .from(teamCollaborations)
      .where(eq(teamCollaborations.id, id))
      .limit(1);
    if (!result.length) throw new Error("Team collaboration not found");
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(teamCollaborations)
      .set(data)
      .where(eq(teamCollaborations.id, id))
      .returning();
    return {
      message: "Team collaboration updated successfully",
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async remove(id: number) {
    await db.delete(teamCollaborations).where(eq(teamCollaborations.id, id));
    return {
      message: "Team collaboration deleted successfully",
      httpCode: HttpStatus.OK,
    };
  }
}
