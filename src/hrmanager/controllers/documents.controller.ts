import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { EmployeeDocumentsService } from '../services/documents.service';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateEmployeeDocumentDto } from '../dto/CreateEmployeeDocumentDto';
import { UpdateEmployeeDocumentDto } from '../dto/UpdateEmployeeDocumentDto';

@Controller('employee-documents')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EmployeeDocumentsController {
  constructor(private readonly documentService: EmployeeDocumentsService) {}

  @Post()
  async create(@Body() dto: CreateEmployeeDocumentDto) {
    return this.documentService.create(dto);
  }

  @Get()
  async findAll() {
    return this.documentService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.documentService.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEmployeeDocumentDto) {
    return this.documentService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.documentService.delete(id);
  }
}
