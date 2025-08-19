export class CreateExpenseDto {
  employeeId: string;
  category: string;
  amount: number;
  reason: string;
  approvedById?: string;
  approved?: boolean;
}
