export class CreateProductTaskDto {
  productId: number;
  title: string;
  description: string;
  status?: string; // optional (default = "pending")
  assignedTo: string;
  deadline: string; // or Date if handling date type directly
}
