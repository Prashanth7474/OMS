import { Module } from '@nestjs/common';
import { ApprovalsController } from './controllers/approvals.controller';
import { AssetsController } from './controllers/assets.controller';
import { VendorsController } from './controllers/vendors.controller';
import { ExpensesController } from './controllers/expenses.controller';
import { TransportSchedulesController } from './controllers/transport-schedules.controller';
import { AssetRequestsController } from './controllers/asset-requests.controller';
import { EmployeeMovementsController } from './controllers/employee-movements.controller';
import { FacilityBookingController } from './controllers/facility-booking.controller';
import { MaintenanceLogsController } from './controllers/maintenance-logs.controller';
import { ProjectResourcesController } from './controllers/project-resources.controller';
import { TaskOperationsController } from './controllers/task-operations.controller';
import { ApprovalsService } from './services/approvals.service';
import { AssetRequestsService } from './services/asset-requests.service';
import { AssetsService } from './services/assets.service';
import { EmployeeMovementsService } from './services/employee-movements.service';
import { ExpensesService } from './services/expenses.service';
import { FacilityBookingService } from './services/facility-booking.service';
import { MaintenanceLogsService } from './services/maintenance-logs.service';
import { ProjectResourcesService } from './services/project-resources.service';
import { TaskOperationsService } from './services/task-operations.service';
import { TransportSchedulesService } from './services/transport-schedules.service';
import { VendorsService } from './services/vendors.service';

@Module({
  controllers: [
    ApprovalsController,
    AssetsController,
    VendorsController,
    ExpensesController,
    TransportSchedulesController,
    AssetRequestsController,
    EmployeeMovementsController,
    FacilityBookingController,
    MaintenanceLogsController,
    ProjectResourcesController,
    TaskOperationsController
  ],
  providers: [
    ApprovalsService,
    AssetRequestsService,
    AssetsService,
    EmployeeMovementsService,
    ExpensesService,
    FacilityBookingService,
    MaintenanceLogsService,
    ProjectResourcesService,
    TaskOperationsService,
    TransportSchedulesService,
    VendorsService
  ],
})
export class operational_manager_module { }
