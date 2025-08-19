import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { payrolls } from 'src/database/schemas/hr manager/payrolls';
import { eq } from 'drizzle-orm';

@Injectable()
export class PayrollsService {
  private computeTotal(base: number, bonus = 0, deductions = 0) {
    return base + bonus - deductions;
  }

  async create(data: any) {
    const totalPayable = this.computeTotal(+data.baseSalary, +data.bonus || 0, +data.deductions || 0);
    const result = await db.insert(payrolls)
      .values({ ...data, totalPayable })
      .returning();
    return { message: 'Payroll generated', data: result[0] };
  }

  async findAll() {
    return await db.select().from(payrolls);
  }

  async findById(id: number) {
    const result = await db.select().from(payrolls).where(eq(payrolls.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Payroll not found');
    return result[0];
  }

  async update(id: number, updates: any) {
    const existing = await this.findById(id);
    const merged = {
      ...existing,
      ...updates,
    };
    const totalPayable = this.computeTotal(+merged.baseSalary, +merged.bonus || 0, +merged.deductions || 0);

    const result = await db.update(payrolls)
      .set({ ...updates, totalPayable })
      .where(eq(payrolls.id, id))
      .returning();

    return { message: 'Payroll updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db.delete(payrolls).where(eq(payrolls.id, id)).returning();
    if (!result.length) throw new NotFoundException('Payroll not found');
    return { message: 'Payroll deleted' };
  }
}
