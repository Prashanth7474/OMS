import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { DepartmentService } from './department.service';
import { DepartmentsDTO } from 'src/dto/DepartmentsDTO';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { Roles } from 'src/auth/role.decorator';

@Controller('department')
@UseGuards( JwtAuthGuard,RolesGuard)
export class DepartmentController {
  constructor(private readonly departmentService: DepartmentService) {}
  @Roles('CEO')
  @Post('create_dept')
  create(@Body() data: DepartmentsDTO){
    return this.departmentService.create(data)
  }

  @Get('get_dept')
  get(){
    return this.departmentService.getAll()
  }
}
