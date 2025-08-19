// controllers/project-resources.controller.ts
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
import { ProjectResourcesService } from '../services/project-resources.service';
import { CreateProjectResourceDto } from '../dto/CreateProjectResourceDto';
import { UpdateProjectResourceDto } from '../dto/UpdateProjectResourceDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('project_resources')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectResourcesController {
  constructor(private readonly service: ProjectResourcesService) {}

  @Post('create')
  @Roles('operational_manager', 'project_manager')
  async create(@Body() dto: CreateProjectResourceDto) {
    return this.service.create(dto);
  }

  @Get('all')
  async findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProjectResourceDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.delete(id);
  }
}
