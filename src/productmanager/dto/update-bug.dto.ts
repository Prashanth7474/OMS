import { IsOptional, IsString, IsIn } from 'class-validator';

export class UpdateBugDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsIn(['Low', 'Medium', 'High', 'Critical'])
  @IsOptional()
  severity?: string;

  @IsString()
  @IsIn(['Open', 'In Progress', 'Resolved', 'Closed'])
  @IsOptional()
  status?: string;
}
