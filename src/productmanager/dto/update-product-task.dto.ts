export class UpdateProductTaskDto {
  productId?: number;
  title?: string;
  description?: string;
  status?: string;
  assignedTo?: string;
  deadline?: string; // or Date
}
