// controllers/asset-requests.controller.ts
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
import { AssetRequestsService } from '../services/asset-requests.service';
import { CreateAssetRequestDto } from '../dto/CreateAssetRequestDto';
import { UpdateAssetRequestDto } from '../dto/UpdateAssetRequestDto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/role.decorator';

@Controller('asset_requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AssetRequestsController {
  constructor(private readonly service: AssetRequestsService) {}

  @Post('create')
  @Roles('employee', 'operational_manager')
  async create(@Body() dto: CreateAssetRequestDto) {
    return this.service.createAssetRequest(dto);
  }

  @Get('all')
  async getAll() {
    return this.service.getAllRequests();
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getRequestById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAssetRequestDto) {
    return this.service.updateRequest(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteRequest(id);
  }
}
