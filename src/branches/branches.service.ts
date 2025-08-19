import { HttpCode, HttpStatus, Injectable } from '@nestjs/common';
import { db } from 'src/database/db.connection';
import { branches } from 'src/database/schemas/branch/branches';
import { BranchesDTO } from 'src/dto/BranchesDTO';

@Injectable()
export class BranchesService {
    async fetchAllBranches() {
        return await db.select().from(branches);    
    }
    async registerBranch(dto) {
        let branch;
        try{
            branch=await db.insert(branches).values(dto).returning();
            return {
                data:branch,
                message:"new branch created",
                HttpCode:HttpStatus.OK
            }
        }
        catch(err){
            console.error("Branch registration failed:", err);
            return {
                data: null,
                message: "Failed to create branch",
                HttpCode: HttpStatus.INTERNAL_SERVER_ERROR
            }
        }

    }
}
