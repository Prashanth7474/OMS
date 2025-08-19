export class CreateEmployeeTransferDto {
  employeeId: string;
  fromBranchId: number;
  toBranchId: number;
  fromDepartmentId: number;
  toDepartmentId: number;
  transferDate: string; // ISO string e.g., "2025-08-06"
  reason?: string;
}
