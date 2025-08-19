// src/modules/assets/services/assets.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { assets } from 'src/database/schemas/operationalManager/assets';
import { eq } from 'drizzle-orm';

@Injectable()
export class AssetsService {
  async createAsset(data: any) {
    const result = await db.insert(assets).values(data).returning();
    return {
      message: 'Asset created successfully',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllAssets() {
    return await db.select().from(assets);
  }

  async getAssetById(id: number) {
    const result = await db.select().from(assets).where(eq(assets.assetId, id)).limit(1);
    if (!result.length) throw new Error('Asset not found');
    return result[0];
  }

  async updateAsset(id: number, data: any) {
    const result = await db.update(assets).set(data).where(eq(assets.assetId, id)).returning();
    return {
      message: 'Asset updated successfully',
      data: result[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteAsset(id: number) {
    await db.delete(assets).where(eq(assets.assetId, id));
    return {
      message: 'Asset deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
