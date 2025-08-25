import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { AdminRole } from '../schemas/admin.schema';

export class CreateAdminDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsEnum(AdminRole)
  @IsNotEmpty()
  role: AdminRole;
}
