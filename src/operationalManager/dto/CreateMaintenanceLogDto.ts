export class CreateMaintenanceLogDto {
  assetId: number;
  issue: string;
  resolvedBy?: string;
  resolvedDate?: string; // ISO string
  notes?: string;
}


