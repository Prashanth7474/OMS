import { Injectable } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { departments } from 'src/database/schemas/employees/departments';



@Injectable()
export class DepartmentService {

    async create(data: any){
        const dept= await  db.insert(departments).values(data).returning();
        return dept;
    }

    async getAll(){
        return await db.select().from(departments);
    }
}
