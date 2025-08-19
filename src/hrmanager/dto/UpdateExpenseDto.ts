export class UpdateExpenseDto {
  category?: string;
  amount?: number;
  reason?: string;
  approvedById?: string;
  approved?: boolean;
}
