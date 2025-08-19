import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";

import { CreateProductTaskDto } from "../dto/create-product-task.dto";
import { UpdateProductTaskDto } from "../dto/update-product-task.dto";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { ProductTasksService } from "../service/product-tasks.service";

@Controller('product-tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductTasksController {
  constructor(private readonly taskService: ProductTasksService) {}

  @Post()
  @Roles('ProductManager', 'Admin')
  async create(@Body() dto: CreateProductTaskDto) {
    return this.taskService.create(dto);
  }

  @Get()
  async getAll() {
    return this.taskService.getAll();
  }

  @Get(':id')
  async getById(@Param('id') id: number) {
    return this.taskService.getById(id);
  }

  @Put(':id')
  @Roles('ProductManager', 'Admin')
  async update(@Param('id') id: number, @Body() dto: UpdateProductTaskDto) {
    return this.taskService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ProductManager', 'Admin')
  async delete(@Param('id') id: number) {
    return this.taskService.remove(id);
  }
}
