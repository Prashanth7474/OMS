import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { expenseApprovals } from '../../database/schemas/hr manager/expenseApprovals';
import { eq } from 'drizzle-orm';

@Injectable()
export class ExpenseApprovalsService {
  async create(data: any) {
    const created = await db.insert(expenseApprovals).values(data).returning();
    return {
      message: 'Expense approval created',
      data: created[0],
    };
  }

  async findAll() {
    return await db.select().from(expenseApprovals);
  }

  async findById(id: number) {
    const result = await db
      .select()
      .from(expenseApprovals)
      .where(eq(expenseApprovals.id, id))
      .limit(1);

    if (!result.length) throw new NotFoundException('Approval not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(expenseApprovals)
      .set(data)
      .where(eq(expenseApprovals.id, id))
      .returning();

    if (!updated.length) throw new NotFoundException('Approval not found');
    return {
      message: 'Expense approval updated',
      data: updated[0],
    };
  }

  async delete(id: number) {
    const deleted = await db
      .delete(expenseApprovals)
      .where(eq(expenseApprovals.id, id))
      .returning();

    if (!deleted.length) throw new NotFoundException('Approval not found');
    return { message: 'Approval deleted' };
  }
}
