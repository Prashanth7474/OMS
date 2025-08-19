export class CreateExpenseApprovalDto {
  expenseId: number;
  approvedById: string;
  status?: 'approved' | 'rejected' | 'pending';
}
