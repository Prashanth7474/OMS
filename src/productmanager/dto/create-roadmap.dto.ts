export class CreateRoadmapDto {
  productId: number;
  goal: string;
  targetDate?: string; // or Date
  priority?: string;
}
