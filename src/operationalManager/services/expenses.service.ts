// services/expenses.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { expenses } from 'src/database/schemas/operationalManager/expenses';
import { eq } from 'drizzle-orm';

@Injectable()
export class ExpensesService {
  async createExpense(data: any) {
    const result = await db.insert(expenses).values(data).returning();
    return {
      message: 'Expense submitted successfully',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllExpenses() {
    return await db.select().from(expenses);
  }

  async getExpenseById(id: number) {
    const result = await db.select().from(expenses).where(eq(expenses.id, id)).limit(1);
    if (!result.length) throw new Error('Expense not found');
    return result[0];
  }

  async updateExpense(id: number, data: any) {
    const updated = await db.update(expenses).set(data).where(eq(expenses.id, id)).returning();
    return {
      message: 'Expense updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteExpense(id: number) {
    await db.delete(expenses).where(eq(expenses.id, id));
    return {
      message: 'Expense deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
