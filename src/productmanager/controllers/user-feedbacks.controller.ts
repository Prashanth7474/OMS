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
import { UserFeedbacksService } from "../service/user-feedbacks.service";
import { CreateUserFeedbackDto } from "../dto/create-user-feedback.dto";
import { UpdateUserFeedbackDto } from "../dto/update-user-feedback.dto";

@Controller("user-feedbacks")
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserFeedbacksController {
  constructor(private readonly feedbackService: UserFeedbacksService) {}

  @Post()
  @Roles("ProductManager", "Admin")
  create(@Body() dto: CreateUserFeedbackDto) {
    return this.feedbackService.create(dto);
  }

  @Get()
  getAll() {
    return this.feedbackService.getAll();
  }

  @Get(":id")
  getById(@Param("id") id: number) {
    return this.feedbackService.getById(id);
  }

  @Put(":id")
  @Roles("ProductManager", "Admin")
  update(@Param("id") id: number, @Body() dto: UpdateUserFeedbackDto) {
    return this.feedbackService.update(id, dto);
  }

  @Delete(":id")
  @Roles("ProductManager", "Admin")
  delete(@Param("id") id: number) {
    return this.feedbackService.delete(id);
  }
}
