import {
  IsString,
  IsInt,
  IsOptional
} from 'class-validator';

export class CreateJobDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  postedBy: string; // if employeeId is string. 

  @IsInt()
  departmentId: number;

  @IsInt()
  branchId: number;

  @IsOptional()
  @IsString()
  postedAt?: string; // ISO date string; optional since DB sets default
}
