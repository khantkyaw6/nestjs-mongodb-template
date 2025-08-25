import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { DashboardLoginDto } from './dto/dashboard-login.dto';
import { MobileLoginDto } from './dto/mobile-login.dto';
import { RequestOtpDto } from 'src/otp/dto/request-otp.dto';
import { VerifyOtpDto } from 'src/otp/dto/verify-otp.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('dashboard/login')
  @HttpCode(HttpStatus.OK)
  dashboardLogin(@Body() loginDto: DashboardLoginDto) {
    return this.authService.dashboardLogin(loginDto);
  }

  @Post('mobile/request-otp')
  @HttpCode(HttpStatus.OK)
  requestOtp(@Body() requestOtpDto: RequestOtpDto) {
    return this.authService.requestOtp(requestOtpDto);
  }
  @Post('mobile/verify-otp')
  @HttpCode(HttpStatus.OK)
  verifyOtp(@Body() verifyOtpDto: VerifyOtpDto) {
    return this.authService.verifyOtp(verifyOtpDto);
  }

  @Post('mobile/login')
  @HttpCode(HttpStatus.OK)
  mobileLogin(@Body() loginDto: MobileLoginDto) {
    return this.authService.mobileLogin(loginDto);
  }
}
