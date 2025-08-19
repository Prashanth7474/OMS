// services/maintenance-logs.service.ts
import { Injectable, HttpStatus } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { maintenanceLogs } from 'src/database/schemas/operationalManager/maintenance_logs';
import { eq } from 'drizzle-orm';

@Injectable()
export class MaintenanceLogsService {
  async createLog(data: any) {
    const log = await db.insert(maintenanceLogs).values(data).returning();
    return {
      message: 'Maintenance log created',
      data: log[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllLogs() {
    return await db.select().from(maintenanceLogs);
  }

  async getLogById(id: number) {
    const result = await db.select().from(maintenanceLogs).where(eq(maintenanceLogs.id, id)).limit(1);
    if (!result.length) throw new Error('Log not found');
    return result[0];
  }

  async updateLog(id: number, data: any) {
    const updated = await db.update(maintenanceLogs).set(data).where(eq(maintenanceLogs.id, id)).returning();
    return {
      message: 'Maintenance log updated',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteLog(id: number) {
    await db.delete(maintenanceLogs).where(eq(maintenanceLogs.id, id));
    return {
      message: 'Maintenance log deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
