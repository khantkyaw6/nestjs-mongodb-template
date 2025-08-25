import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Admin } from 'src/admins/schemas/admin.schema';
import { DashboardLoginDto } from '../dto/dashboard-login.dto';
import { MobileLoginDto } from '../dto/mobile-login.dto';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { comparePassword } from 'src/utils/password.utils';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/schemas/user.schema';
import { AUTH_SOURCE } from 'src/constants/auth.constant';

type safeAdmin = Omit<Admin, 'password'>;
type safeUser = Omit<User, 'password'>;

export interface LoginResponse {
  message: string;
  data: {
    user: safeAdmin | safeUser;
    token: string;
  };
}

@Injectable()
export class AuthRepository {
  constructor(
    @InjectModel(Admin.name) private readonly adminModel: Model<Admin>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async dashboardLogin(loginDto: DashboardLoginDto): Promise<LoginResponse> {
    const { email, password } = loginDto;
    const checkAdmin = await this.adminModel
      .findOne({ email })
      .select('-__v -updatedAt')
      .lean();

    if (!checkAdmin) throw new NotFoundException('Admin Not Found.');

    const checkPassword = await comparePassword(password, checkAdmin.password);

    if (!checkPassword) throw new BadRequestException('Password Incorrect.');
    const { password: _, ...safeAdmin } = checkAdmin;

    const payload = {
      sub: checkAdmin._id.toString(),
      email: checkAdmin.email,
      role: checkAdmin.role,
      from: AUTH_SOURCE.DASHBOARD,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successfully.',
      data: {
        user: safeAdmin,
        token,
      },
    };
  }

  async mobileLogin(loginDto: MobileLoginDto): Promise<LoginResponse> {
    const { email, password } = loginDto;
    const checkUser = await this.userModel.findOne({ email });

    if (!checkUser) throw new NotFoundException('User Not Found.');

    const checkPassword = await comparePassword(password, checkUser.password);

    if (!checkPassword) throw new BadRequestException('Password Incorrect.');

    const payload = {
      sub: checkUser._id.toString(),
      email: checkUser.email,
      from: AUTH_SOURCE.MOBILE,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successfully.',
      data: {
        user: checkUser,
        token,
      },
    };
  }
}
