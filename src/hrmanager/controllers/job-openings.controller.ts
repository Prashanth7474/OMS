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
import { JobOpeningsService } from "../services/job-openings.service";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { CreateJobDto } from "../dto/CreateJobDto";
import { UpdateJobDto } from "../dto/UpdateJobDto";

@Controller('job-openings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class JobOpeningsController {
  constructor(private readonly jobService: JobOpeningsService) {}

  @Post()
  async create(@Body() dto: CreateJobDto) {
    return this.jobService.createNewJob(dto);
  }

  @Get()
  async findAll() {
    return this.jobService.fetchAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.jobService.fetchById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateJobDto) {
    return this.jobService.updateJobOpenings(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.jobService.removeJobById(id);
  }
}
