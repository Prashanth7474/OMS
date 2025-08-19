import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { assets } from 'src/database/schemas/hr manager/assets';
import { eq } from 'drizzle-orm';

@Injectable()
export class AssetsService {
  async create(data: any) {
    const created = await db.insert(assets).values(data).returning();
    return {
      message: 'Asset created successfully',
      data: created[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(assets);
  }

  async findById(id: number) {
    const asset = await db.select().from(assets).where(eq(assets.assetId, id)).limit(1);
    if (!asset.length) throw new NotFoundException('Asset not found');
    return asset[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(assets).set(data).where(eq(assets.assetId, id)).returning();
    if (!updated.length) throw new NotFoundException('Asset not found');
    return {
      message: 'Asset updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    const deleted = await db.delete(assets).where(eq(assets.assetId, id)).returning();
    if (!deleted.length) throw new NotFoundException('Asset not found');
    return {
      message: 'Asset deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
