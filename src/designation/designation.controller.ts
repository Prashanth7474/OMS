import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { DesignationService } from './designation.service';
import { DesignationsDTO } from 'src/dto/DesignationsDTO';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { Roles } from 'src/auth/role.decorator';

@Controller('designation')
@UseGuards( JwtAuthGuard,RolesGuard)
export class DesignationController {
  constructor(private readonly designationService: DesignationService) {}
  @Roles('CEO','HR')
  @Post('create_Designation')
  createDes(@Body() data: DesignationsDTO){
    return this.designationService.create(data);
  }

  @Get('getDesg')
  get(){
    return this.designationService.get()
  }
}
