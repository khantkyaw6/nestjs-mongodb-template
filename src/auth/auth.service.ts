import { Injectable } from '@nestjs/common';
import { DashboardLoginDto } from './dto/dashboard-login.dto';
import { AuthRepository } from './repositories/auth.repository';
import { RequestOtpDto } from 'src/otp/dto/request-otp.dto';
import { OtpRepository } from 'src/otp/repositories/otp.repository';
import { VerifyOtpDto } from 'src/otp/dto/verify-otp.dto';
import { MobileLoginDto } from './dto/mobile-login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly otpRepository: OtpRepository,
  ) {}
  async dashboardLogin(loginDto: DashboardLoginDto) {
    const result = await this.authRepository.dashboardLogin(loginDto);
    return result;
  }

  async requestOtp(requestOtpDto: RequestOtpDto) {
    const result = await this.otpRepository.requestOtp(requestOtpDto);
    return result;
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto) {
    const result = await this.otpRepository.verifyOtp(verifyOtpDto);
    return result;
  }

  async mobileLogin(loginDto: MobileLoginDto) {
    const result = await this.authRepository.mobileLogin(loginDto);
    return result;
  }
}
