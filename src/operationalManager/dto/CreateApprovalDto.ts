export class CreateApprovalDto {
  requestType: string;
  requestId: number;
  approvedBy: string;
  approvalDate?: string;
  status?: string;
}
