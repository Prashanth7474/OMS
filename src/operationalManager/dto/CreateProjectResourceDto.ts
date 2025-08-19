export class CreateProjectResourceDto {
  projectId: number;
  resourceType: string;
  description?: string;
  quantity: number;
  allocatedBy: string;
}
