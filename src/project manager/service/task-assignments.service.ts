import { Injectable, ConflictException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { eq, and, isNull } from "drizzle-orm";
import { taskAssignments } from "src/database/schemas/project manager/taskAssignments";

@Injectable()
export class TaskAssignmentsService {

  async assignTask(
    taskId: number,
    employeeIds: number[], // support for single or multiple
    data: any,
    user: any
  ) {
    const assignments = employeeIds.map((employeeId) => ({
      taskId,
      employeeId:String(employeeId),
      assignedBy: String(user.id),
      createdBy: String(user.id),
      remarks: data.remarks,
      estimatedHours: data.estimatedHours,
    }));

    try {
      const result = await db.insert(taskAssignments).values(assignments).returning();
      return {
        statusCode: 201,
        message: "Task assigned",
        data: result,
      };
    } catch (error) {
      console.error("Assignment failed", error);
      throw new ConflictException("Some tasks may already be assigned.");
    }
  }

  async updateAssignment(id: number, updates: any, user: any) {
    const updated = await db.update(taskAssignments)
      .set({ ...updates, updatedBy: user.id })
      .where(eq(taskAssignments.assignmentId, id))
      .returning();
    return {
      statusCode: 200,
      message: "Assignment updated",
      data: updated[0],
    };
  }

  async fetchAll() {
    return await db.select().from(taskAssignments).where(isNull(taskAssignments.deletedAt));
  }

  async softDelete(id: number, user: any) {
    await db.update(taskAssignments)
      .set({ deletedAt: new Date(), updatedBy: user.id })
      .where(eq(taskAssignments.assignmentId, id));
    return {
      statusCode: 200,
      message: "Assignment deleted",
    };
  }
}
