import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Otp } from '../schemas/otp.schema';
import { Model } from 'mongoose';
import { ApiResponse } from 'src/common/interfaces/api-response.interface';
import { RequestOtpDto } from '../dto/request-otp.dto';
import * as nodemailer from 'nodemailer';
import * as pug from 'pug';
import * as path from 'path';
import { VerifyOtpDto } from '../dto/verify-otp.dto';
import { UsersRepository } from 'src/users/repositories/users.repository';
import { hashPassword } from 'src/utils/password.utils';

@Injectable()
export class OtpRepository {
  constructor(
    @InjectModel(Otp.name) private readonly otpModel: Model<Otp>,
    private readonly usersRepository: UsersRepository,
  ) {}

  async sendOtpEmail(email: string, otp: string) {
    const templatePath = path.join(
      __dirname,
      '..',
      '..',
      'templates',
      'otp-email.pug',
    );

    const compiledFunction = pug.compileFile(templatePath);
    const html = compiledFunction({ otp });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_EMAIL_AUTH_USER,
        pass: process.env.SMTP_EMAIL_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Your One-Time Verification Code',
      html,
    });
  }

  async requestOtp(
    requestOtpDto: RequestOtpDto,
  ): Promise<ApiResponse<Otp, 'otp'>> {
    const { email } = requestOtpDto;
    const checkUser = await this.usersRepository.findUserByEmail(email);
    console.log({ checkUser });

    if (checkUser)
      throw new BadRequestException('This email already have an account.');

    const checkOtp = await this.otpModel.findOne({ email, verified: false });

    if (checkOtp)
      throw new BadRequestException(
        'OTP already sent. Please wait before requesting again.',
      );

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    const newOtp = await this.otpModel.create({
      email,
      otp: otpCode,
    });

    await this.sendOtpEmail(email, otpCode);

    return {
      message: 'Otp send successfully.',
      data: { otp: newOtp },
    };
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<ApiResponse<null>> {
    const { name, email, otp, password } = verifyOtpDto;

    const otpDoc = await this.otpModel.findOne({ email, otp, verified: false });

    if (!otpDoc) {
      throw new NotFoundException('Invalid or expired OTP.');
    }

    otpDoc.verified = true;
    await otpDoc.save();

    await this.usersRepository.createUser({
      name,
      email,
      password: await hashPassword(password),
    });

    return { message: 'OTP verified and user registered successfully.' };
  }
}
