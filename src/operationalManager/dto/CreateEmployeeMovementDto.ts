export class CreateEmployeeMovementDto {
  employeeId: string;
  fromLocation: string;
  toLocation: string;
  movedOn: string; // ISO date string
  reason: string;
}


