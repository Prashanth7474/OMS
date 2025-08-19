import { Injectable, HttpStatus } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { db } from 'src/database/db.connection';
import { features } from 'src/database/schemas/product manager/features';
import { CreateFeatureDto } from '../dto/create-feature.dto';
import { UpdateFeatureDto } from '../dto/update-feature.dto';

@Injectable()
export class FeaturesService {
  async createFeature(data: CreateFeatureDto) {
    const feature = await db.insert(features).values(data).returning();
    return {
      message: 'Feature added successfully',
      data: feature[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllFeatures() {
    const result = await db.select().from(features);
    return {
      message: 'All features fetched',
      data: result,
      httpCode: HttpStatus.OK,
    };
  }

  async getFeatureById(id: number) {
    const feature = await db.select().from(features).where(eq(features.id, id)).limit(1);
    if (!feature.length) throw new Error('Feature not found');
    return {
      message: 'Feature found',
      data: feature[0],
      httpCode: HttpStatus.OK,
    };
  }

  async updateFeature(id: number, data: UpdateFeatureDto) {
    const updated = await db.update(features).set(data).where(eq(features.id, id)).returning();
    return {
      message: 'Feature updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteFeature(id: number) {
    await db.delete(features).where(eq(features.id, id));
    return {
      message: 'Feature deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
