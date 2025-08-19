import { Injectable } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { designations } from 'src/database/schemas/employees/designations';



@Injectable()
export class DesignationService {
    async create(data: any){
            return await db.insert(designations).values(data).returning()
        }
    
        async get (){
            return await db.select().from(designations)
        }
}

