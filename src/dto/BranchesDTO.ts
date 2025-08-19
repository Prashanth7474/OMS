import { IsEmail, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class BranchesDTO {
  @IsString()
  @IsNotEmpty()
  name: string; // e.g., "Hyderabad HQ", "Mumbai Office"

  @IsString()
  @IsNotEmpty()
  @Length(3, 10)
  code: string; // e.g., "HYD01", "MUM01"

  @IsString()
  @IsNotEmpty()
  address: string; // Full address text

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  state: string;

  @IsString()
  @IsOptional()
  country: string = 'India'; // Default to India

  @IsString()
  @IsOptional()
  zipCode: string;

  @IsString()
  @IsOptional()
  contactNumber?: string; // Optional branch-level phone

  @IsEmail()
  @IsOptional()
  email?: string; // Optional branch admin email
}
