// controllers/task-operations.controller.ts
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
import { TaskOperationsService } from '../services/task-operations.service';
import { CreateTaskOperationDto } from '../dto/CreateTaskOperationDto';
import { UpdateTaskOperationDto } from '../dto/UpdateTaskOperationDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('task_operations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TaskOperationsController {
  constructor(private readonly service: TaskOperationsService) {}

  @Post('create')
  @Roles('employee', 'team_lead', 'project_manager')
  async create(@Body() dto: CreateTaskOperationDto) {
    return this.service.create(dto);
  }

  @Get('all')
  async getAll() {
    return this.service.getAll();
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskOperationDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.delete(id);
  }
}
