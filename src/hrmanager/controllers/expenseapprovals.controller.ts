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
import { ExpenseApprovalsService } from '../services/expenseapproval.service';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateExpenseApprovalDto } from '../dto/CreateExpenseApprovalDto';
import { UpdateExpenseApprovalDto } from '../dto/UpdateExpenseApprovalDto';

@Controller('expense-approvals')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ExpenseApprovalsController {
  constructor(private readonly approvalService: ExpenseApprovalsService) {}

  @Post()
  async create(@Body() dto: CreateExpenseApprovalDto) {
    return this.approvalService.create(dto);
  }

  @Get()
  async findAll() {
    return this.approvalService.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.approvalService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateExpenseApprovalDto,
  ) {
    return this.approvalService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.approvalService.delete(id);
  }
}
