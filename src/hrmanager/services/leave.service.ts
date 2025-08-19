import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { leaveRequests } from 'src/database/schemas/hr manager/leave_requests';
import { eq } from 'drizzle-orm';

@Injectable()
export class LeaveRequestsService {
  async create(data: any) {
    const result = await db.insert(leaveRequests).values(data).returning();
    return { message: 'Leave request submitted', data: result[0] };
  }

  async findAll() {
    return await db.select().from(leaveRequests);
  }

  async findById(id: number) {
    const result = await db
      .select()
      .from(leaveRequests)
      .where(eq(leaveRequests.id, id))
      .limit(1);
    if (!result.length) throw new NotFoundException('Leave request not found');
    return result[0];
  }

  async updateStatus(id: number, status: 'Pending' | 'Approved' | 'Rejected') {
    const result = await db
      .update(leaveRequests)
      .set({ status })
      .where(eq(leaveRequests.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Leave request not found');
    return { message: 'Leave status updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db
      .delete(leaveRequests)
      .where(eq(leaveRequests.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Leave request not found');
    return { message: 'Leave request deleted' };
  }
}
