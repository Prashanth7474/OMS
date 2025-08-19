export class CreatePerformanceReviewDto {
  employeeId: string;
  reviewedBy: string;
  score: number;
  comments?: string;
}
