import { Injectable, HttpStatus, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { bugs } from 'src/database/schemas/product manager/bugs';
import { eq } from 'drizzle-orm';
import { CreateBugDto } from '../dto/create-bug.dto';
import { UpdateBugDto } from '../dto/update-bug.dto';

@Injectable()
export class BugsService {
  async createBug(data: CreateBugDto) {
    if (typeof data.reportedBy !== 'string') {
      throw new Error(`reportedBy must be a string. Received: ${typeof data.reportedBy}`);
    }
    const result = await db.insert(bugs).values(data).returning();

    return {
      message: 'Bug reported successfully',
      data: result[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async getAllBugs() {
    const all = await db.select().from(bugs);
    return {
      message: 'All bugs fetched',
      data: all,
      httpCode: HttpStatus.OK,
    };
  }

  async getBugById(id: number) {
    const result = await db.select().from(bugs).where(eq(bugs.id, id)).limit(1);
    if (!result.length) throw new NotFoundException('Bug not found');
    return {
      message: 'Bug found',
      data: result[0],
      httpCode: HttpStatus.OK,
    };
  }

  async updateBug(id: number, data: UpdateBugDto) {
    const result = await db.update(bugs).set(data).where(eq(bugs.id, id)).returning();
    if (!result.length) throw new NotFoundException('Bug not found or update failed');
    return {
      message: 'Bug updated',
      data: result[0],
      httpCode: HttpStatus.OK,
    };
  }

  async deleteBug(id: number) {
    const deleted = await db.delete(bugs).where(eq(bugs.id, id));
    return {
      message: 'Bug deleted',
      httpCode: HttpStatus.OK,
    };
  }
}
