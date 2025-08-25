import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../schemas/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import {
  paginationBuilder,
  PaginationParamsInterface,
} from 'src/common/helpers/pagination.builder';
import { PaginationRepositoryResponse } from 'src/common/interfaces/api-response.interface';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  async findAllUsers({
    paginationParams,
  }: {
    paginationParams: PaginationParamsInterface;
  }): Promise<PaginationRepositoryResponse<User[]>> {
    const { page, limit } = paginationParams;
    const [users, totalUsers] = await Promise.all([
      this.userModel
        .find()
        .limit(limit)
        .skip(limit * page)
        .sort({ createdAt: -1 })
        .select('-__v -createdAt -updatedAt -password')
        .lean(),
      this.userModel.countDocuments(),
    ]);

    const pagination = paginationBuilder({
      page,
      limit,
      foundResult: users.length,
      totalResult: totalUsers,
    });

    return {
      rows: users ?? [],
      pagination,
    };
  }

  async findUserById(id: string): Promise<User | null> {
    return await this.userModel
      .findById(id)
      .select('-__v -password -updatedAt -createdAt');
  }

  async findUserByEmail(email: string): Promise<User | null> {
    const user = await this.userModel
      .findOne({ email })
      .select('-__v -password -updatedAt -createdAt');

    return user;
  }

  async createUser(createUserDto: CreateUserDto): Promise<User> {
    const newUser = new this.userModel(createUserDto);
    return newUser.save();
  }

  async updateUser(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<User | null> {
    return await this.userModel.findByIdAndUpdate(id, updateUserDto);
  }

  async deleteUser(id: string): Promise<User | null> {
    return await this.userModel.findByIdAndDelete(id);
  }
}
