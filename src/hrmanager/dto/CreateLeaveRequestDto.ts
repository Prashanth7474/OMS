export class CreateLeaveRequestDto {
  employeeId: string;
  fromDate: string; // YYYY-MM-DD
  toDate: string;   // YYYY-MM-DD
  reason: string;
}
