import { Module } from '@nestjs/common';
import { BugsController } from './controllers/bugs.controller';
import { FeaturesController } from './controllers/features.controller';
import { ProductDocumentsController } from './controllers/product-documents.controller';
import { ProductSchedulesController } from './controllers/product-schedules.controller';
import { ProductTasksController } from './controllers/product-tasks.controller';
import { ProductVersionsController } from './controllers/product-versions.controller';
import { ProductController } from './controllers/product.controller';
import { ProductPerformanceController } from './controllers/productperformance.controller';
import { RoadmapsController } from './controllers/roadmaps.controller';
import { UserFeedbacksController } from './controllers/user-feedbacks.controller';
import { TeamCollaborationsController } from './controllers/team-collaborations.controller';
import { BugsService } from './service/bugs.service';
import { FeaturesService } from './service/features.service';
import { ProductDocumentsService } from './service/product-documents.service';
import { ProductSchedulesService } from './service/product-schedules.service';
import { ProductTasksService } from './service/product-tasks.service';
import { ProductVersionsService } from './service/product-versions.service';
import { ProductService } from './service/product.service';
import { ProductPerformanceService } from "./service/productperformances.service";
import { RoadmapsService } from './service/roadmaps.service';
import { UserFeedbacksService } from './service/user-feedbacks.service';
import { TeamCollaborationsService } from './service/team-collaborations.service';

@Module({
    controllers: [
        BugsController,
        FeaturesController,
        ProductDocumentsController,
        ProductSchedulesController, 
        ProductTasksController, 
        ProductVersionsController, 
        ProductController, 
        ProductPerformanceController, 
        RoadmapsController, 
        UserFeedbacksController, 
        TeamCollaborationsController],

    providers: [
        BugsService, 
        FeaturesService, 
        ProductDocumentsService, 
        ProductSchedulesService, 
        ProductTasksService, 
        ProductVersionsService, 
        ProductService, 
        ProductPerformanceService, 
        RoadmapsService, 
        UserFeedbacksService, 
        TeamCollaborationsService
    ]
})
export class ProductmanagerModule { }