import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesDTO } from 'src/dto/RolesDTO';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { Roles } from 'src/auth/role.decorator';

@Controller('roles')
@UseGuards( JwtAuthGuard,RolesGuard)
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}
  @Roles('CEO')
  @Post('create_Roles')
  create(@Body() data : RolesDTO){
    return this.rolesService.create(data)
  }

  @Get('get_Roles')
  getAll(){
    return this.rolesService.getAll()
  }
}
