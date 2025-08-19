export class UpdateFeatureDto {
  title?: string;
  description?: string;
  status?: 'planned' | 'in-progress' | 'completed' | 'rejected';
}