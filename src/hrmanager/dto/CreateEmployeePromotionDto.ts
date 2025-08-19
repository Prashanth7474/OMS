export class CreateEmployeePromotionDto {
  employeeId: string;
  promotedBy: string;
  newRole: string;
  promotionDate: string; // ISO format date (e.g. "2025-08-06")
  remarks?: string;
}
