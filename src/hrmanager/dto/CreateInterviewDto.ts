export class CreateInterviewDto {
  applicationId: number;
  scheduledBy: string; // employeeId
  scheduledAt: Date;
  modeOfInterview: string; // "Online", "Offline", etc.
}
