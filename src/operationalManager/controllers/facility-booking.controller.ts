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
import { FacilityBookingService } from '../services/facility-booking.service';
import { CreateFacilityBookingDto } from '../dto/CreateFacilityBookingDto';
import { UpdateFacilityBookingDto } from '../dto/UpdateFacilityBookingDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('facility_booking')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FacilityBookingController {
  constructor(private readonly service: FacilityBookingService) {}

  @Post('create')
  @Roles('employee', 'operational_manager')
  async create(@Body() dto: CreateFacilityBookingDto) {
    return this.service.create(dto);
  }

  @Get('all')
  async getAll() {
    return this.service.findAll();
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.findById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFacilityBookingDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.delete(id);
  }
}
