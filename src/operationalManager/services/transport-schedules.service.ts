import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { transportSchedules } from 'src/database/schemas/operationalManager/transport_schedules';
import { eq } from 'drizzle-orm';

@Injectable()
export class TransportSchedulesService {
  async createSchedule(data: any) {
    const result = await db.insert(transportSchedules).values(data).returning();
    return {
      message: 'Transport schedule created',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllSchedules() {
    return await db.select().from(transportSchedules);
  }

  async getScheduleById(id: number) {
    const result = await db.select().from(transportSchedules).where(eq(transportSchedules.id, id)).limit(1);
    if (!result.length) throw new Error('Schedule not found');
    return result[0];
  }

  async updateSchedule(id: number, data: any) {
    const updated = await db.update(transportSchedules).set(data).where(eq(transportSchedules.id, id)).returning();
    return {
      message: 'Transport schedule updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteSchedule(id: number) {
    await db.delete(transportSchedules).where(eq(transportSchedules.id, id));
    return {
      message: 'Transport schedule deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
