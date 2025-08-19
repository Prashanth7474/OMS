export class CreateResignationDto {
  employeeId: string;
  reason: string;
  resignedAt?: string; // optional, ISO format timestamp
}
