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
import { PerformanceReviewsService } from "../service/performance-reviews.service";

@Controller("performance-reviews")
@UseGuards(JwtAuthGuard, RolesGuard)
export class PerformanceReviewsController {
  constructor(private readonly service: PerformanceReviewsService) {}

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
  async findById(@Param("id") reviewId: number) {
    return this.service.findById(reviewId);
  }

  @Put(":id")
  @Roles("CEO", "ProjectManager", "TeamLead")
  async update(@Param("id") reviewId: number, @Body() dto: any, @Req() req: any) {
    return this.service.update(reviewId, dto, req.user);
  }

  @Delete(":id")
  @Roles("CEO", "ProjectManager")
  async delete(@Param("id") reviewId: number, @Req() req: any) {
    return this.service.softDelete(reviewId, req.user);
  }
}
