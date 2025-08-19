import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';
import { EmployeesModule } from './employees/employees.module';
import { DepartmentModule } from './department/department.module';
import { DesignationModule } from './designation/designation.module';
import { BranchesModule } from './branches/branches.module';
import { HrmanagerModule } from './hrmanager/hrmanager.module';
import { ProductmanagerModule } from './productmanager/productmanager.module';


@Module({
  imports: [AuthModule,RolesModule,EmployeesModule,DepartmentModule,DesignationModule, BranchesModule, HrmanagerModule,ProductmanagerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
