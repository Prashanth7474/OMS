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
import { TransportSchedulesService } from '../services/transport-schedules.service';
import { CreateTransportScheduleDto } from '../dto/CreateTransportScheduleDto';
import { UpdateTransportScheduleDto } from '../dto/UpdateTransportScheduleDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('transport_schedules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TransportSchedulesController {
  constructor(private readonly service: TransportSchedulesService) {}

  @Post('create')
  @Roles('operational_manager')
  async create(@Body() dto: CreateTransportScheduleDto) {
    return this.service.createSchedule(dto);
  }

  @Get('all')
  async findAll() {
    return this.service.getAllSchedules();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.getScheduleById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTransportScheduleDto) {
    return this.service.updateSchedule(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteSchedule(id);
  }
}
