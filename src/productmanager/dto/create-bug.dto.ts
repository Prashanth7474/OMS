import { IsNotEmpty, IsOptional, IsString, IsInt, IsIn } from 'class-validator';

export class CreateBugDto {
  @IsInt()
  @IsNotEmpty()
  productId: number;

  @IsString()
  @IsNotEmpty()
  reportedBy: string; 

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsIn(['Low', 'Medium', 'High', 'Critical'])
  @IsNotEmpty()
  severity: string;

  @IsString()
  @IsIn(['Open', 'In Progress', 'Resolved', 'Closed'])
  @IsOptional()
  status?: string;
}
