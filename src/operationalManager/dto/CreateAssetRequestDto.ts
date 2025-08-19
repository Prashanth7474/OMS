export class CreateAssetRequestDto {
  employeeId: string;
  assetName: string;
  reason: string;
  requestDate?: string; // optional if not passed manually
  status?: string;
}