import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { EmployeesService } from './employees.service';

import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { Roles } from 'src/auth/role.decorator';
import { UsersAccountsDTO } from 'src/dto/UsersAccountsDTO';

@Controller('employees')
@UseGuards( JwtAuthGuard,RolesGuard)
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}
  @Roles('CEO')
  @Post('createEmp')
  async createEmp(@Body() data:UsersAccountsDTO){
    return await this.employeesService.create(data);
  }
  @Roles('CEO')
  @Get('getAll')
  async getAll(){
    return await this.employeesService.getAll()
  }
  @Get('getMe')
  async getMe(@Req() req){
    return await this.employeesService.getMe(req.user.employeeId);
  }
  
}
