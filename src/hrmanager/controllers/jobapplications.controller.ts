import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
  ParseIntPipe,
} from "@nestjs/common";

import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { CreateJobApplicationDto } from "../dto/CreateJobApplicationDto";
import { UpdateJobApplicationDto } from "../dto/UpdateJobApplicationDto";
import { JobApplicationsService } from "../services/jobapplications.service";

@Controller('job-applications')
@UseGuards(JwtAuthGuard, RolesGuard)
export class JobApplicationsController {
  constructor(private readonly jobAppService: JobApplicationsService) {}

  @Post()
  async create(@Body() dto: CreateJobApplicationDto) {
    return this.jobAppService.create(dto);
  }

  @Get()
  async findAll() {
    return this.jobAppService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jobAppService.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateJobApplicationDto) {
    return this.jobAppService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.jobAppService.delete(id);
  }
}
