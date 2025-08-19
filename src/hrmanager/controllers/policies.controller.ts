import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { HrPoliciesService } from '../services/policies.service';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateHrPolicyDto } from '../dto/CreateHrPolicyDto';
import { UpdateHrPolicyDto } from '../dto/UpdateHrPolicyDto';

@Controller('hr-policies')
@UseGuards(JwtAuthGuard, RolesGuard)
export class HrPoliciesController {
  constructor(private readonly hrPolicyService: HrPoliciesService) {}

  @Post()
  async create(@Body() dto: CreateHrPolicyDto) {
    return this.hrPolicyService.create(dto);
  }

  @Get()
  async findAll() {
    return this.hrPolicyService.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.hrPolicyService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHrPolicyDto,
  ) {
    return this.hrPolicyService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.hrPolicyService.delete(id);
  }
}
