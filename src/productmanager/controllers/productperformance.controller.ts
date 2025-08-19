import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { ProductPerformanceService } from "../service/productperformances.service";
import { CreateProductPerformanceDto } from "../dto/createProductPerformanceDto";
import { UpdateProductPerformanceDto } from "../dto/updateProductPerformanceDto";

@Controller("product-performance")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductPerformanceController {
  constructor(private readonly performanceService: ProductPerformanceService) {}

  @Post()
  @Roles("ProductManager", "Admin")
  create(@Body() dto: CreateProductPerformanceDto) {
    return this.performanceService.create(dto);
  }

  @Get()
  getAll() {
    return this.performanceService.getAll();
  }

  @Get(":id")
  getById(@Param("id") id: number) {
    return this.performanceService.getById(id);
  }

  @Put(":id")
  @Roles("ProductManager", "Admin")
  update(@Param("id") id: number, @Body() dto: UpdateProductPerformanceDto) {
    return this.performanceService.update(id, dto);
  }

  @Delete(":id")
  @Roles("ProductManager", "Admin")
  delete(@Param("id") id: number) {
    return this.performanceService.delete(id);
  }
}