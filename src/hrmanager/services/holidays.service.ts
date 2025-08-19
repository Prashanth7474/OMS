import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { holidayCalendar } from 'src/database/schemas/hr manager/holiday_calendar';
import { eq } from 'drizzle-orm';

@Injectable()
export class HolidayCalendarService {
  async create(data: any) {
    const result = await db.insert(holidayCalendar).values(data).returning();
    return { message: 'Holiday added', data: result[0] };
  }

  async findAll() {
    return await db.select().from(holidayCalendar);
  }

  async findById(id: number) {
    const result = await db
      .select()
      .from(holidayCalendar)
      .where(eq(holidayCalendar.id, id))
      .limit(1);

    if (!result.length) throw new NotFoundException('Holiday not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const result = await db
      .update(holidayCalendar)
      .set(data)
      .where(eq(holidayCalendar.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Holiday not found');
    return { message: 'Holiday updated', data: result[0] };
  }

  async delete(id: number) {
    const result = await db
      .delete(holidayCalendar)
      .where(eq(holidayCalendar.id, id))
      .returning();

    if (!result.length) throw new NotFoundException('Holiday not found');
    return { message: 'Holiday deleted' };
  }
}
