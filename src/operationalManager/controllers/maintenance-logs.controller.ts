// controllers/maintenance-logs.controller.ts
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
import { MaintenanceLogsService } from '../services/maintenance-logs.service';
import { CreateMaintenanceLogDto } from '../dto/CreateMaintenanceLogDto';
import { UpdateMaintenanceLogDto } from '../dto/UpdateMaintenanceLogDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('maintenance_logs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceLogsController {
  constructor(private readonly service: MaintenanceLogsService) {}

  @Post('create')
  @Roles('operational_manager', 'maintenance_team')
  async create(@Body() dto: CreateMaintenanceLogDto) {
    return this.service.createLog(dto);
  }

  @Get('all')
  async getAll() {
    return this.service.getAllLogs();
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getLogById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMaintenanceLogDto) {
    return this.service.updateLog(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteLog(id);
  }
}
