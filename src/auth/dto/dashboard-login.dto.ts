import { IsEmail, IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class DashboardLoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
