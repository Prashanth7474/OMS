// services/vendors.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { vendors } from 'src/database/schemas/operationalManager/vendors';
import { eq } from 'drizzle-orm';

@Injectable()
export class VendorsService {
  async createVendor(data: any) {
    const result = await db.insert(vendors).values(data).returning();
    return {
      message: 'Vendor created successfully',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllVendors() {
    return await db.select().from(vendors);
  }

  async getVendorById(id: number) {
    const result = await db.select().from(vendors).where(eq(vendors.id, id)).limit(1);
    if (!result.length) throw new Error('Vendor not found');
    return result[0];
  }

  async updateVendor(id: number, data: any) {
    const updated = await db.update(vendors).set(data).where(eq(vendors.id, id)).returning();
    return {
      message: 'Vendor updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteVendor(id: number) {
    await db.delete(vendors).where(eq(vendors.id, id));
    return {
      message: 'Vendor deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
