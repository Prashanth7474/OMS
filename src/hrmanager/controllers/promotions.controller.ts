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
import { EmployeePromotionsService } from '../services/promotions.service';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateEmployeePromotionDto } from '../dto/CreateEmployeePromotionDto';
import { UpdateEmployeePromotionDto } from '../dto/UpdateEmployeePromotionDto';

@Controller('employee-promotions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EmployeePromotionsController {
  constructor(private readonly promotionService: EmployeePromotionsService) {}

  @Post()
  async create(@Body() dto: CreateEmployeePromotionDto) {
    return this.promotionService.create(dto);
  }

  @Get()
  async findAll() {
    return this.promotionService.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.promotionService.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEmployeePromotionDto) {
    return this.promotionService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.promotionService.delete(id);
  }
}
