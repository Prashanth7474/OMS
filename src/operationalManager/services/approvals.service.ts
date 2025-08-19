// services/approvals.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { approvals } from 'src/database/schemas/operationalManager/approvals';
import { eq } from 'drizzle-orm';

@Injectable()
export class ApprovalsService {
  async createApproval(data: any) {
    const result = await db.insert(approvals).values(data).returning();
    return {
      message: 'Approval recorded',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllApprovals() {
    return await db.select().from(approvals);
  }

  async getApprovalById(id: number) {
    const result = await db.select().from(approvals).where(eq(approvals.id, id)).limit(1);
    if (!result.length) throw new Error('Approval not found');
    return result[0];
  }

  async updateApproval(id: number, data: any) {
    const result = await db.update(approvals).set(data).where(eq(approvals.id, id)).returning();
    return {
      message: 'Approval updated',
      data: result[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteApproval(id: number) {
    await db.delete(approvals).where(eq(approvals.id, id));
    return {
      message: 'Approval deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
