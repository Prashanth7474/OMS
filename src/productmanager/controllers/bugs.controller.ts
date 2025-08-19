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
import { BugsService } from '../service/bugs.service';
import { CreateBugDto } from '../dto/create-bug.dto';
import { UpdateBugDto } from '../dto/update-bug.dto';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('bugs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BugsController {
  constructor(private readonly bugsService: BugsService) {}

  @Post()
  async create(@Body() dto: CreateBugDto) {
    return this.bugsService.createBug(dto);
  }

  @Get()
  async findAll() {
    return this.bugsService.getAllBugs();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.bugsService.getBugById(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBugDto,
  ) {
    return this.bugsService.updateBug(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.bugsService.deleteBug(id);
  }
}
