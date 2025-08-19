import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { expenses } from 'src/database/schemas/hr manager/expenses';
import { eq } from 'drizzle-orm';

@Injectable()
export class ExpensesService {
  async create(data: any) {
    const created = await db.insert(expenses).values(data).returning();
    return {
      message: 'Expense submitted successfully',
      data: created[0],
    };
  }

  async findAll() {
    return await db.select().from(expenses);
  }

  async findById(id: number) {
    const result = await db
      .select()
      .from(expenses)
      .where(eq(expenses.id, id))
      .limit(1);

    if (!result.length) throw new NotFoundException('Expense not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db
      .update(expenses)
      .set(data)
      .where(eq(expenses.id, id))
      .returning();

    if (!updated.length) throw new NotFoundException('Expense not found');
    return {
      message: 'Expense updated successfully',
      data: updated[0],
    };
  }

  async delete(id: number) {
    const deleted = await db
      .delete(expenses)
      .where(eq(expenses.id, id))
      .returning();

    if (!deleted.length) throw new NotFoundException('Expense not found');
    return { message: 'Expense deleted' };
  }
}
