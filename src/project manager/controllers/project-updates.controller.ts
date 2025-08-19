import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/jwt.authguard";
import { Roles } from "src/auth/role.decorator";
import { RolesGuard } from "src/auth/roles.guard";
import { ProjectUpdatesService } from "../service/project-updates.service";

@Controller("project-updates")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectUpdatesController {
  constructor(private readonly service: ProjectUpdatesService) {}

  @Post()
  @Roles("CEO", "ProjectManager", "TeamLead")
  async create(@Body() dto: any, @Req() req: any) {
    return this.service.create(dto, req.user);
  }

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: number) {
    return this.service.findOne(id);
  }

  @Put(":id")
  @Roles("CEO", "ProjectManager", "TeamLead")
  async update(@Param("id") id: number, @Body() dto: any, @Req() req: any) {
    return this.service.update(id, dto, req.user);
  }

  @Delete(":id")
  @Roles("CEO", "ProjectManager", "TeamLead")
  async delete(@Param("id") id: number, @Req() req: any) {
    return this.service.softDelete(id, req.user);
  }
}
