import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { EmployeeMovementsService } from '../services/employee-movements.service';
import { CreateEmployeeMovementDto } from '../dto/CreateEmployeeMovementDto';
import { UpdateEmployeeMovementDto } from '../dto/UpdateEmployeeMovementDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('employee_movements')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EmployeeMovementsController {
  constructor(private readonly service: EmployeeMovementsService) {}

  @Post('create')
  @Roles('operational_manager')
  async create(@Body() dto: CreateEmployeeMovementDto) {
    return this.service.createMovement(dto);
  }

  @Get('all')
  async findAll() {
    return this.service.getAllMovements();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getMovementById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEmployeeMovementDto) {
    return this.service.updateMovement(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteMovement(id);
  }
}
