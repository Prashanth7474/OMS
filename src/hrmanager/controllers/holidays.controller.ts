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
import { HolidayCalendarService } from '../services/holidays.service';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateHolidayDto } from '../dto/CreateHolidayDto';
import { UpdateHolidayDto } from '../dto/UpdateHolidayDto';

@Controller('holiday-calendar')
@UseGuards(JwtAuthGuard, RolesGuard)
export class HolidayCalendarController {
  constructor(private readonly holidayService: HolidayCalendarService) {}

  @Post()
  async create(@Body() dto: CreateHolidayDto) {
    return this.holidayService.create(dto);
  }

  @Get()
  async findAll() {
    return this.holidayService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.holidayService.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateHolidayDto) {
    return this.holidayService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.holidayService.delete(id);
  }
}
