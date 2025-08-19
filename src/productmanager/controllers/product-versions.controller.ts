import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";

import { CreateProductVersionDto } from "../dto/create-product-version.dto";
import { UpdateProductVersionDto } from "../dto/update-product-version.dto";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { ProductVersionsService } from "../service/product-versions.service";

@Controller('product-versions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductVersionsController {
  constructor(private readonly versionService: ProductVersionsService) {}

  @Post()
  @Roles('ProductManager', 'Admin')
  async create(@Body() dto: CreateProductVersionDto) {
    return this.versionService.create(dto);
  }

  @Get()
  async getAll() {
    return this.versionService.getAll();
  }

  @Get(':id')
  async getById(@Param('id') id: number) {
    return this.versionService.getById(id);
  }

  @Put(':id')
  @Roles('ProductManager', 'Admin')
  async update(@Param('id') id: number, @Body() dto: UpdateProductVersionDto) {
    return this.versionService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ProductManager', 'Admin')
  async delete(@Param('id') id: number) {
    return this.versionService.remove(id);
  }
}
