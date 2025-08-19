import { Module } from '@nestjs/common';
import { AssetsController } from './controllers/assets.controller';
import { AttendanceController } from './controllers/attendance.controller';
import { EmployeeDocumentsController } from './controllers/documents.controller';
import { ExpenseApprovalsController } from './controllers/expenseapprovals.controller';
import { ExpensesController } from './controllers/expenses.controller';
import { FeedbacksController } from './controllers/feedback.controller';
import { HolidayCalendarController } from './controllers/holidays.controller';
import { InterviewsController } from './controllers/interviews.controller';
import { JobOpeningsController } from './controllers/job-openings.controller';
import { JobApplicationsController } from './controllers/jobapplications.controller';
import { LeaveRequestsController } from './controllers/leave.controller';
import { NoticesController } from './controllers/notices.controller';
import { PayrollsController } from './controllers/payroll.controller';
import { PerformanceReviewsController } from './controllers/performance.controller';
import { HrPoliciesController } from './controllers/policies.controller';
import { EmployeePromotionsController } from './controllers/promotions.controller';
import { RemindersController } from './controllers/reminders.controller';
import { ResignationsController } from './controllers/resignations.controller';
import { EmployeeTransfersController } from './controllers/transfers.controller';
import { AssetsService } from './services/assets.service';
import { AttendanceService } from './services/attendance.service';
import { EmployeeDocumentsService } from './services/documents.service';
import { ExpensesService } from './services/expense.service';
import { ExpenseApprovalsService } from './services/expenseapproval.service';
import { FeedbacksService } from './services/feedback.service';
import { HolidayCalendarService } from './services/holidays.service';
import { InterviewsService } from './services/interviews.service';
import { JobOpeningsService } from './services/job-openings.service';
import { JobApplicationsService } from './services/jobapplications.service';
import { LeaveRequestsService } from './services/leave.service';
import { NoticesService } from './services/notices.service';
import { PayrollsService } from './services/payroll.service';
import { PerformanceReviewsService } from './services/performance.service';
import { HrPoliciesService } from './services/policies.service';
import { EmployeePromotionsService } from './services/promotions.service';
import { RemindersService } from './services/reminders.service';
import { ResignationsService } from './services/resignations.service';
import { EmployeeTransfersService } from './services/transfers.service';

@Module({
  controllers: [
    AssetsController,
    AttendanceController,
    EmployeeDocumentsController,
    ExpenseApprovalsController,
    ExpensesController,
    FeedbacksController,
    HolidayCalendarController,
    InterviewsController,
    JobOpeningsController,
    JobApplicationsController,
    LeaveRequestsController,
    NoticesController,
    PayrollsController,
    PerformanceReviewsController,
    HrPoliciesController,
    EmployeePromotionsController,
    RemindersController,
    ResignationsController,
    EmployeeTransfersController

  ],
  providers: [
    AssetsService,
    AttendanceService,
    EmployeeDocumentsService,
    ExpensesService,
    ExpenseApprovalsService,
    FeedbacksService,
    HolidayCalendarService,
    InterviewsService,
    JobOpeningsService,
    JobApplicationsService,
    LeaveRequestsService,
    NoticesService,
    PayrollsService,
    PerformanceReviewsService,
    HrPoliciesService,
    EmployeePromotionsService,
    RemindersService,
    ResignationsService,
    EmployeeTransfersService
  ],
})
export class HrmanagerModule { }


