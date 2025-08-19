import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { attendanceRecords } from 'src/database/schemas/hr manager/attendance_records';
import { eq } from 'drizzle-orm';

@Injectable()
export class AttendanceService {
  async create(data: any) {
    const inserted = await db.insert(attendanceRecords).values(data).returning();
    return {
      message: 'Attendance marked',
      data: inserted[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(attendanceRecords);
  }

  async findById(id: number) {
    const result = await db.select().from(attendanceRecords).where(eq(attendanceRecords.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Attendance record not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(attendanceRecords).set(data).where(eq(attendanceRecords.id, id)).returning();
    if (!updated.length) throw new NotFoundException('Attendance record not found');
    return {
      message: 'Attendance updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    const deleted = await db.delete(attendanceRecords).where(eq(attendanceRecords.id, id)).returning();
    if (!deleted.length) throw new NotFoundException('Attendance record not found');
    return {
      message: 'Attendance deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
