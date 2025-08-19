export class CreateExpenseDto {
  employeeId: string;
  amount: number;
  reason: string;
  dateSubmitted?: string; 
  approved?: boolean;
}


