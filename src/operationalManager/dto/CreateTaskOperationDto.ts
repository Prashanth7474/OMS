export class CreateTaskOperationDto {
  taskId: number;
  operationType: string;
  operatedBy: string;
  remarks?: string;
}
