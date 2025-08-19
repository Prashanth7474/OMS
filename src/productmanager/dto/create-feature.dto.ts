export class CreateFeatureDto {
  productId: number;
  title: string;
  description: string;
  status?: 'planned' | 'in-progress' | 'completed' | 'rejected';
}