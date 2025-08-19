import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { facilityBooking } from 'src/database/schemas/operationalManager/facility_booking';
import { eq } from 'drizzle-orm';

@Injectable()
export class FacilityBookingService {
  async create(data: any) {
    const booking = await db.insert(facilityBooking).values(data).returning();
    return {
      message: 'Facility booked successfully',
      data: booking[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(facilityBooking);
  }

  async findById(id: number) {
    const result = await db.select().from(facilityBooking).where(eq(facilityBooking.id, id)).limit(1);
    if (!result.length) throw new Error('Booking not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(facilityBooking).set(data).where(eq(facilityBooking.id, id)).returning();
    return {
      message: 'Booking updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    await db.delete(facilityBooking).where(eq(facilityBooking.id, id));
    return {
      message: 'Booking cancelled',
      httpCode: HttpStatus.OK,
    };
  }
}
