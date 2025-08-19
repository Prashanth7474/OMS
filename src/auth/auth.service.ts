import { HttpStatus, Injectable, OnModuleInit } from '@nestjs/common';
import { db } from '../database/db.connection';
import * as bcrypt from 'bcrypt';

import { count, eq } from 'drizzle-orm';
import * as jwt from 'jsonwebtoken';
import { roles } from '../database/schemas/employees/role';
import { departments } from '../database/schemas/employees/departments';
import { designations } from '../database/schemas/employees/designations';
import { employees } from '../database/schemas/employees/employee';
import { generateNextEmployeeId } from 'src/utils/employee-id.generator';


@Injectable()
export class AuthService implements OnModuleInit {
  async onModuleInit() {
    await this.createPredefinedCEO();
  }

  private async createPredefinedCEO() {
    const ceoEmail = 'tarunchowdarychekuri690@gmail.com';
    const ceoPassword = 'ceo123';
    const ceoRoleName = 'CEO';
    const defaultDeptName = 'Executive';
    const defaultDesigTitle = 'Chief Executive Officer';

    // 1. Create role if not exists
    let ceoRole = await db.select().from(roles).where(eq(roles.name, ceoRoleName));
    let ceoRoleId: number;

    if (ceoRole.length === 0) {
      const result = await db.insert(roles).values({ name: ceoRoleName, description: 'Top-level role' }).returning();
      ceoRoleId = result[0].roleId;
    } else {
      ceoRoleId = ceoRole[0].roleId;
    }

    // 2. Create department if not exists
    let department = await db.select().from(departments).where(eq(departments.name, defaultDeptName));
    let departmentId: number;

    if (department.length === 0) {
      const result = await db.insert(departments).values({ name: defaultDeptName, description: 'CEO department' }).returning();
      departmentId = result[0].departmentId;
    } else {
      departmentId = department[0].departmentId;
    }

    // 3. Create designation if not exists
    let designation = await db.select().from(designations).where(eq(designations.title, defaultDesigTitle));
    let designationId: number;

    if (designation.length === 0) {
      const result = await db.insert(designations).values({ title: defaultDesigTitle, description: 'CEO designation' }).returning();
      designationId = result[0].designationId;
    } else {
      designationId = designation[0].designationId;
    }

    // 4. Check if CEO user exists
    const existing = await db.select().from(employees).where(eq(employees.email, ceoEmail));
    if (existing.length === 0) {
      const hash = await bcrypt.hash(ceoPassword, 10);
      const employeeId = await generateNextEmployeeId(); // 👈 Safely generated


      // Insert into employees
      const employeeRes = await db.insert(employees).values({
        employeeId,
        firstName: 'CEO',
        lastName: 'Camelq',
        username: 'CEO',
        email: ceoEmail,
        phone: '9999999999',
        passwordHash: hash,
        roleId: ceoRoleId,
        departmentId,
        designationId,
        doj: new Date().toISOString(),
        // doj: new Date(),
        profilePhoto: null


      });

      console.log('✅ Predefined CEO account created.');
    } else {
      console.log('ℹ Predefined CEO already exists.');
    }
  }
  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.passwordHash, 10);
    const empId = await generateNextEmployeeId(); // 👈 Safely generated
    console.log(empId);
    if (empId === null) {
      console.error("Employee ID not created");
      return {
        message: "Failed to generate employee ID",
        HttpCode: HttpStatus.INTERNAL_SERVER_ERROR,
      };
    }
    else {
      await db.insert(employees).values({ ...data, employeeId: empId, passwordHash: hashedPassword });
      return { message: 'User registered' };
    }

  }

  async login(data: any) {
    const result = await db.select().from(employees).where(eq(employees.email, data.email));
    const user = result[0];
    console.log(user);
    
    if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
      throw new Error('Invalid credentials');
    }
    const roleResult = await db.select().from(roles).where(eq(roles.roleId, user.roleId));
    const roleRes = roleResult[0]
    const token = jwt.sign({ sub: user.employeeId, name: user.username, role: roleRes.name }, `${process.env.JWT_SecretKey}`, { expiresIn: process.env.JWT_EXPIRESIN });
    return { token };
  }

  async getUserByEmail(email: string) {
    const user = await db.select().from(employees).where(eq(employees.email, email));
    return user[0];

  }
}
