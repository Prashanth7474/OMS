// services/project-resources.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { projectResources } from 'src/database/schemas/operationalManager/project_resources';
import { eq } from 'drizzle-orm';

@Injectable()
export class ProjectResourcesService {
  async create(data: any) {
    const result = await db.insert(projectResources).values(data).returning();
    return {
      message: 'Resource allocated to project',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(projectResources);
  }

  async findById(id: number) {
    const result = await db.select().from(projectResources).where(eq(projectResources.id, id)).limit(1);
    if (!result.length) throw new Error('Resource not found');
    return result[0];
  }

  async update(id: number, data: any) {
    const result = await db.update(projectResources).set(data).where(eq(projectResources.id, id)).returning();
    return {
      message: 'Resource updated',
      data: result[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    await db.delete(projectResources).where(eq(projectResources.id, id));
    return {
      message: 'Resource deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
