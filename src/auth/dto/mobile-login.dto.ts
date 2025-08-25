import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class MobileLoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
