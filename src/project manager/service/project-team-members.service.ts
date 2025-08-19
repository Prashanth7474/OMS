import { Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq, isNull } from "drizzle-orm";
import { projectTeamMembers } from "src/database/schemas/project manager/projectTeamMembers";

@Injectable()
export class ProjectTeamMembersService {
  async create(data: any, user: any) {
    const result = await db.insert(projectTeamMembers).values({
      ...data,
      createdBy: user.id,
    }).returning();
    return { statusCode: 201, message: "Team member added", data: result[0] };
  }

  async findAll() {
    return await db.select().from(projectTeamMembers).where(isNull(projectTeamMembers.deletedAt));
  }

  async findByProject(projectId: number) {
    return await db.select().from(projectTeamMembers)
      .where(eq(projectTeamMembers.projectId, projectId));
  }

  async findOne(memberId: number) {
    const result = await db.select().from(projectTeamMembers).where(eq(projectTeamMembers.memberId, memberId)).limit(1);
    if (!result.length) throw new NotFoundException("Team member not found");
    return result[0];
  }

  async update(memberId: number, data: any, user: any) {
    const updated = await db.update(projectTeamMembers)
      .set({ ...data, updatedBy: user.id })
      .where(eq(projectTeamMembers.memberId, memberId))
      .returning();
    return { statusCode: 200, message: "Team member updated", data: updated[0] };
  }

  async softDelete(memberId: number, user: any) {
    await db.update(projectTeamMembers)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(projectTeamMembers.memberId, memberId));
    return { statusCode: 200, message: "Team member removed successfully" };
  }
}
