export class CreateFeedbackDto {
  employeeId: string;     // Recipient
  submittedBy: string;    // Giver
  rating: number;
  comments?: string;
}
