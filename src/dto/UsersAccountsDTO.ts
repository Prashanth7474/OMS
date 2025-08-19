import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class UsersAccountsDTO {
  @IsNotEmpty()
  firstName: string;

  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  password_hash: string;

  @IsString()
  roleId: number;

  username: string;
  phone?: string;
}
