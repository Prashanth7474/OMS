import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";

import { CreateProductDocumentDto } from "../dto/create-product-document.dto";
import { UpdateProductDocumentDto } from "../dto/update-product-document.dto";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { ProductDocumentsService } from "../service/product-documents.service";

@Controller('product-documents')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductDocumentsController {
  constructor(private readonly documentService: ProductDocumentsService) {}

  @Post()
  @Roles('ProductManager', 'Admin')
  async create(@Body() dto: CreateProductDocumentDto) {
    return this.documentService.create(dto);
  }

  @Get()
  async getAll() {
    return this.documentService.getAll();
  }

  @Get(':id')
  async getById(@Param('id') id: number) {
    return this.documentService.getById(id);
  }

  @Put(':id')
  @Roles('ProductManager', 'Admin')
  async update(@Param('id') id: number, @Body() dto: UpdateProductDocumentDto) {
    return this.documentService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ProductManager', 'Admin')
  async delete(@Param('id') id: number) {
    return this.documentService.remove(id);
  }
}
