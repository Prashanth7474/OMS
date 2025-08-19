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
import { TeamCollaborationsService } from "../service/team-collaborations.service";
import { CreateTeamCollaborationDto } from "../dto/create-team-collaboration.dto";
import { UpdateTeamCollaborationDto } from "../dto/update-team-collaboration.dto";

@Controller("team-collaborations")
@UseGuards(JwtAuthGuard, RolesGuard)
export class TeamCollaborationsController {
  constructor(private readonly teamService: TeamCollaborationsService) {}

  @Post()
  @Roles("ProductManager", "Admin")
  create(@Body() dto: CreateTeamCollaborationDto) {
    return this.teamService.create(dto);
  }

  @Get()
  getAll() {
    return this.teamService.getAll();
  }

  @Get(":id")
  getById(@Param("id") id: number) {
    return this.teamService.getById(id);
  }

  @Put(":id")
  @Roles("ProductManager", "Admin")
  update(@Param("id") id: number, @Body() dto: UpdateTeamCollaborationDto) {
    return this.teamService.update(id, dto);
  }

  @Delete(":id")
  @Roles("ProductManager", "Admin")
  delete(@Param("id") id: number) {
    return this.teamService.remove(id);
  }
}
