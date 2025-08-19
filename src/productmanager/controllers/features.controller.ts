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
import { FeaturesService } from '../service/features.service';
import { CreateFeatureDto } from '../dto/create-feature.dto';
import { UpdateFeatureDto } from '../dto/update-feature.dto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('features')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FeaturesController {
  constructor(private readonly featureService: FeaturesService) {}

  @Post()
  async create(@Body() dto: CreateFeatureDto) {
    return this.featureService.createFeature(dto);
  }

  @Get()
  async findAll() {
    return this.featureService.getAllFeatures();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.featureService.getFeatureById(id);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFeatureDto) {
    return this.featureService.updateFeature(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.featureService.deleteFeature(id);
  }
}
