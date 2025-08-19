// controllers/approvals.controller.ts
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
import { ApprovalsService } from '../services/approvals.service';
import { CreateApprovalDto } from '../dto/CreateApprovalDto';
import { UpdateApprovalDto } from '../dto/UpdateApprovalDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('approvals')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ApprovalsController {
  constructor(private readonly service: ApprovalsService) {}

  @Post('create')
  @Roles('operational_manager', 'hr_manager', 'director')
  async create(@Body() dto: CreateApprovalDto) {
    return this.service.createApproval(dto);
  }

  @Get('all')
  async getAll() {
    return this.service.getAllApprovals();
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.getApprovalById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateApprovalDto) {
    return this.service.updateApproval(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteApproval(id);
  }
}
