import { Injectable, OnModuleInit } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { db } from 'src/database/db.connection';
import { roles } from 'src/database/schemas/employees/role';



@Injectable()
export class RolesService implements OnModuleInit {
    async onModuleInit() {
        await this.seedRoles();
    }

    private async seedRoles() {
        const predefinedRoles = [
            { name: 'CEO', description: 'Top level executive' },
            { name: 'Director', description: 'Strategic head of department' },
            { name: 'General Manager', description: 'Manages multiple departments' },
            { name: 'Branch Manager', description: 'In-charge of a branch location' },
            { name: 'HR Manager', description: 'Leads HR operations' },
            // { name: 'HR', description: 'Human Resources staff' },
            // { name: 'Recruiter', description: 'Responsible for hiring' },
            { name: 'Ops Manager', description: 'Handles internal operations' },
            { name: 'Project Manager', description: 'Manages delivery projects' },
            { name: 'Product Manager', description: 'Owns product roadmap' },
            { name: 'Team Lead', description: 'Leads technical teams' },
            { name: 'Trainer', description: 'Conducts employee training' },
            { name: 'Employee', description: 'Standard company employee' },
            { name: 'Intern', description: 'Temporary learning role' },
            { name: 'Trainee', description: 'Employee under training period' },
            // { name: 'Admin', description: 'System administration access' },
            // { name: 'Finance Manager', description: 'Oversees financial operations' },
            // { name: 'IT Support', description: 'Manages systems and support' },
        ];

        for (const role of predefinedRoles) {
            const exists = await db.select().from(roles).where(eq(roles.name, role.name));
            if (exists.length === 0) {
                await db.insert(roles).values(role);
                console.log(`✅ Role "${role.name}" created`);
            } else {
                console.log(`ℹ Role "${role.name}" already exists`);
            }
        }
    }
    async create(data: any) {
        return await db.insert(roles).values(data).returning();
    }
    async getAll() {
        return await db.select().from(roles);
    }


}
