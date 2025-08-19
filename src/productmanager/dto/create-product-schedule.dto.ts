export class CreateProductScheduleDto {
  productId: number;
  scheduleTitle: string;
  startTime: Date;
  endTime: Date;
  status?: string; // optional because of default
}
