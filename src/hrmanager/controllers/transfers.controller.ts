import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { EmployeeTransfersService } from '../services/transfers.service';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateEmployeeTransferDto } from '../dto/CreateEmployeeTransferDto';
import { UpdateEmployeeTransferDto } from '../dto/UpdateEmployeeTransferDto';

@Controller('employee-transfers')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EmployeeTransfersController {
  constructor(private readonly transferService: EmployeeTransfersService) {}

  @Post()
  async create(@Body() dto: CreateEmployeeTransferDto) {
    return this.transferService.create(dto);
  }

  @Get()
  async findAll() {
    return this.transferService.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.transferService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEmployeeTransferDto,
  ) {
    return this.transferService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.transferService.delete(id);
  }
}
