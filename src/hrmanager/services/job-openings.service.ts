import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { db } from "src/database/db.connection";
import { jobOpenings } from "src/database/schemas/hr manager/job_openings";
import { eq } from "drizzle-orm";

@Injectable()
export class JobOpeningsService {
  async createNewJob(data: any) {
    const job = await db.insert(jobOpenings).values(data).returning();
    return {
      message: 'New job opening created',
      data: job[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async fetchAll() {
    return await db.select().from(jobOpenings);
  }

  async fetchById(id: number) {
    const job = await db.select().from(jobOpenings).where(eq(jobOpenings.id, id)).limit(1);
    if (!job.length) throw new NotFoundException("Job not found");
    return job[0];
  }

  async updateJobOpenings(id: number, data: any) {
    const updated = await db.update(jobOpenings).set(data).where(eq(jobOpenings.id, id)).returning();
    if (!updated.length) throw new NotFoundException("Job not found for update");
    return {
      message: 'Job updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async removeJobById(id: number) {
    const deleted = await db.delete(jobOpenings).where(eq(jobOpenings.id, id)).returning();
    if (!deleted.length) throw new NotFoundException("Job not found for deletion");
    return {
      message: 'Job deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
