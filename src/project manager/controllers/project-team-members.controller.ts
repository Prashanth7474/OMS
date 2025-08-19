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
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/role.decorator";
import { ProjectTeamMembersService } from "../service/project-team-members.service";

@Controller("project-team-members")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectTeamMembersController {
  constructor(private readonly service: ProjectTeamMembersService) {}

  @Post()
  @Roles("CEO", "ProjectManager")
  async create(@Body() dto: any, @Req() req: any) {
    return this.service.create(dto, req.user);
  }

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Get("project/:projectId")
  async findByProject(@Param("projectId") projectId: number) {
    return this.service.findByProject(projectId);
  }

  @Get(":memberId")
  async findOne(@Param("memberId") memberId: number) {
    return this.service.findOne(memberId);
  }

  @Put(":memberId")
  @Roles("CEO", "ProjectManager")
  async update(@Param("memberId") memberId: number, @Body() dto: any, @Req() req: any) {
    return this.service.update(memberId, dto, req.user);
  }

  @Delete(":memberId")
  @Roles("CEO", "ProjectManager")
  async delete(@Param("memberId") memberId: number, @Req() req: any) {
    return this.service.softDelete(memberId, req.user);
  }
}
