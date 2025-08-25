import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersRepository } from './repositories/users.repository';
import { hashPassword } from 'src/utils/password.utils';
import { ApiResponse } from 'src/common/interfaces/api-response.interface';
import { User } from './schemas/user.schema';
import { PaginationParamsInterface } from 'src/common/helpers/pagination.builder';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async index(
    paginationParams: PaginationParamsInterface,
  ): Promise<ApiResponse<User[], 'users'>> {
    const result = await this.usersRepository.findAllUsers({
      paginationParams,
    });

    return {
      message: 'User list retrived successfully.',
      data: { users: result.rows, pagination: result.pagination },
    };
  }

  async show(id: string): Promise<ApiResponse<User, 'user'>> {
    const user = await this.usersRepository.findUserById(id);

    if (!user) throw new NotFoundException('User not found.');

    return {
      message: 'User detail retrived successfully.',
      data: { user },
    };
  }

  async store(createUserDto: CreateUserDto): Promise<ApiResponse> {
    await this.usersRepository.createUser({
      ...createUserDto,
      password: await hashPassword(createUserDto.password),
    });
    return { message: 'Admin created successfully' };
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const updateUser = await this.usersRepository.updateUser(id, updateUserDto);

    if (!updateUser) throw new NotFoundException('User not found.');

    return {
      message: 'User updated successfully.',
    };
  }

  async delete(id: string) {
    const deleteUser = await this.usersRepository.deleteUser(id);
    if (!deleteUser) throw new NotFoundException('User not found.');

    return { message: 'User deleted successfully.' };
  }
}
