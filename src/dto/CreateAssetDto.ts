export class CreateAssetDto {
  name: string;
  description?: string;
  assignedTo: string; // employeeId
  conditionStatus?: string;
}
