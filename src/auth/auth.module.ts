import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthRepository } from './repositories/auth.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { Admin, AdminSchema } from 'src/admins/schemas/admin.schema';
import { JwtModule } from '@nestjs/jwt';
import { User, UserSchema } from 'src/users/schemas/user.schema';
import { Otp, OtpSchema } from 'src/otp/schemas/otp.schema';
import { OtpRepository } from 'src/otp/repositories/otp.repository';
import { ConfigService } from '@nestjs/config';
import { UsersRepository } from 'src/users/repositories/users.repository';

@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
    MongooseModule.forFeature([
      {
        name: Admin.name,
        schema: AdminSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: Otp.name,
        schema: OtpSchema,
      },
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, OtpRepository, UsersRepository],
})
export class AuthModule {}
