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
import { TaskAssignmentsService } from "../service/task-assignments.service";

@Controller("task-assignments")
@UseGuards(JwtAuthGuard, RolesGuard)
export class TaskAssignmentsController {
  constructor(private readonly service: TaskAssignmentsService) {}

  @Post("assign/:taskId")
  @Roles("CEO", "ProjectManager", "TeamLead")
  async assign(
    @Param("taskId") taskId: number,
    @Body() body: { employeeIds: number[], remarks: string, estimatedHours: number },
    @Req() req: any
  ) {
    return this.service.assignTask(taskId, body.employeeIds, body, req.user);
  }

  @Put(":id")
  @Roles("CEO", "ProjectManager", "TeamLead")
  async update(@Param("id") id: number, @Body() dto: any, @Req() req: any) {
    return this.service.updateAssignment(id, dto, req.user);
  }

  @Get()
  async fetchAll() {
    return this.service.fetchAll();
  }

  @Delete(":id")
  @Roles("CEO", "ProjectManager")
  async softDelete(@Param("id") id: number, @Req() req: any) {
    return this.service.softDelete(id, req.user);
  }
}
