// services/asset-requests.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { assetRequests } from 'src/database/schemas/operationalManager/asset_requests';
import { eq } from 'drizzle-orm';

@Injectable()
export class AssetRequestsService {
  async createAssetRequest(data: any) {
    const request = await db.insert(assetRequests).values(data).returning();
    return {
      message: 'Asset request submitted',
      data: request[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllRequests() {
    return await db.select().from(assetRequests);
  }

  async getRequestById(id: number) {
    const result = await db.select().from(assetRequests).where(eq(assetRequests.id, id)).limit(1);
    if (!result.length) throw new Error('Request not found');
    return result[0];
  }

  async updateRequest(id: number, data: any) {
    const updated = await db.update(assetRequests).set(data).where(eq(assetRequests.id, id)).returning();
    return {
      message: 'Asset request updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteRequest(id: number) {
    await db.delete(assetRequests).where(eq(assetRequests.id, id));
    return {
      message: 'Asset request deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
