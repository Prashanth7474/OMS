import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { hrPolicies } from 'src/database/schemas/hr manager/hr_policies';
import { eq } from 'drizzle-orm';

@Injectable()
export class HrPoliciesService {
  async create(data: any) {
    const result = await db.insert(hrPolicies).values(data).returning();
    return { message: 'Policy created', data: result[0] };
  }

  async findAll() {
    return await db.select().from(hrPolicies);
  }

  async findById(id: number) {
    const result = await db
      .select()
      .from(hrPolicies)
      .where(eq(hrPolicies.id, id))
      .limit(1);
    if (!result.length) throw new NotFoundException('Policy not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const result = await db
      .update(hrPolicies)
      .set(data)
      .where(eq(hrPolicies.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Policy not found');
    return { message: 'Policy updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db
      .delete(hrPolicies)
      .where(eq(hrPolicies.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Policy not found');
    return { message: 'Policy deleted' };
  }
}
