import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";

import { CreateProductScheduleDto } from "../dto/create-product-schedule.dto";
import { UpdateProductScheduleDto } from "../dto/update-product-schedule.dto";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { ProductSchedulesService } from "../service/product-schedules.service";

@Controller('product-schedules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductSchedulesController {
  constructor(private readonly scheduleService: ProductSchedulesService) {}

  @Post()
  @Roles('ProductManager', 'Admin')
  async create(@Body() dto: CreateProductScheduleDto) {
    return this.scheduleService.create(dto);
  }

  @Get()
  async getAll() {
    return this.scheduleService.getAll();
  }

  @Get(':id')
  async getById(@Param('id') id: number) {
    return this.scheduleService.getById(id);
  }

  @Put(':id')
  @Roles('ProductManager', 'Admin')
  async update(@Param('id') id: number, @Body() dto: UpdateProductScheduleDto) {
    return this.scheduleService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ProductManager', 'Admin')
  async delete(@Param('id') id: number) {
    return this.scheduleService.remove(id);
  }
}
