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

import { CreateRoadmapDto } from "../dto/create-roadmap.dto";
import { UpdateRoadmapDto } from "../dto/update-roadmap.dto";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { RoadmapsService } from "../service/roadmaps.service";

@Controller("roadmaps")
@UseGuards(JwtAuthGuard, RolesGuard)
export class RoadmapsController {
  constructor(private readonly roadmapService: RoadmapsService) {}

  @Post()
  @Roles("ProductManager", "Admin")
  create(@Body() dto: CreateRoadmapDto) {
    return this.roadmapService.create(dto);
  }

  @Get()
  getAll() {
    return this.roadmapService.getAll();
  }

  @Get(":id")
  getById(@Param("id") id: number) {
    return this.roadmapService.getById(id);
  }

  @Put(":id")
  @Roles("ProductManager", "Admin")
  update(@Param("id") id: number, @Body() dto: UpdateRoadmapDto) {
    return this.roadmapService.update(id, dto);
  }

  @Delete(":id")
  @Roles("ProductManager", "Admin")
  delete(@Param("id") id: number) {
    return this.roadmapService.remove(id);
  }
}
