import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Delete,
  Put,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ResignationsService } from '../services/resignations.service';
import { CreateResignationDto } from '../dto/CreateResignationDto';
import { UpdateResignationDto } from '../dto/UpdateResignationDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('resignations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ResignationsController {
  constructor(private readonly service: ResignationsService) {}

  @Post()
  async create(@Body() dto: CreateResignationDto) {
    return this.service.create(dto);
  }

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.service.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateResignationDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.delete(id);
  }
}
