import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { employeeDocuments } from 'src/database/schemas/hr manager/employee_documents';
import { eq } from 'drizzle-orm';

@Injectable()
export class EmployeeDocumentsService {
  async create(data: any) {
    const inserted = await db.insert(employeeDocuments).values(data).returning();
    return {
      message: 'Document uploaded successfully',
      data: inserted[0],
      httpCode: HttpStatus.CREATED,
    };
  }

  async findAll() {
    return await db.select().from(employeeDocuments);
  }

  async findById(id: number) {
    const doc = await db.select().from(employeeDocuments).where(eq(employeeDocuments.id, id)).limit(1);
    if (!doc.length) throw new NotFoundException('Document not found');
    return doc[0];
  }

  async update(id: number, data: any) {
    const updated = await db.update(employeeDocuments).set(data).where(eq(employeeDocuments.id, id)).returning();
    if (!updated.length) throw new NotFoundException('Document not found');
    return {
      message: 'Document updated successfully',
      data: updated[0],
      httpCode: HttpStatus.OK,
    };
  }

  async delete(id: number) {
    const deleted = await db.delete(employeeDocuments).where(eq(employeeDocuments.id, id)).returning();
    if (!deleted.length) throw new NotFoundException('Document not found');
    return {
      message: 'Document deleted successfully',
      httpCode: HttpStatus.OK,
    };
  }
}
