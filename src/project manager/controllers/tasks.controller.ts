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
import { TasksService } from "../service/tasks.service";

@Controller("tasks")
@UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
  constructor(private readonly service: TasksService) {}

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
  async findById(@Param("id") taskId: number) {
    return this.service.findById(taskId);
  }

  @Put(":id")
  @Roles("CEO", "ProjectManager", "TeamLead")
  async update(@Param("id") taskId: number, @Body() dto: any, @Req() req: any) {
    return this.service.update(taskId, dto, req.user);
  }

  @Delete(":id")
  @Roles("CEO", "ProjectManager")
  async softDelete(@Param("id") taskId: number, @Req() req: any) {
    return this.service.softDelete(taskId, req.user);
  }
}
