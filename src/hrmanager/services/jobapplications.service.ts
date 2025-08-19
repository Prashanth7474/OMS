import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { jobApplications } from 'src/database/schemas/hr manager/job_applications';
import { eq } from 'drizzle-orm';

@Injectable()
export class JobApplicationsService {
  async create(data: any) {
    const inserted = await db.insert(jobApplications).values(data).returning();
    return {
      message: 'Application submitted',
      data: inserted[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(jobApplications);
  }

  async findById(id: number) {
    const app = await db.select().from(jobApplications).where(eq(jobApplications.id, id)).limit(1);
    if (!app.length) throw new NotFoundException("Application not found");
    return app[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(jobApplications).set(data).where(eq(jobApplications.id, id)).returning();
    if (!updated.length) throw new NotFoundException("Application not found");
    return {
      message: 'Application updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    const deleted = await db.delete(jobApplications).where(eq(jobApplications.id, id)).returning();
    if (!deleted.length) throw new NotFoundException("Application not found");
    return {
      message: 'Application deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
