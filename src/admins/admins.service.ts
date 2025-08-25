import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { AdminsRepository } from './repositories/admins.repository';
import { hashPassword } from 'src/utils/password.utils';
import { ApiResponse } from 'src/common/interfaces/api-response.interface';
import { Admin } from './schemas/admin.schema';
import { PaginationParamsInterface } from 'src/common/helpers/pagination.builder';

@Injectable()
export class AdminsService {
  constructor(private readonly adminsRepository: AdminsRepository) {}

  async index(
    paginationParams: PaginationParamsInterface,
  ): Promise<ApiResponse<Admin[], 'admins'>> {
    const result = await this.adminsRepository.findAllAdmins({
      paginationParams,
    });
    return {
      message: 'Admin list retrived successfully.',
      data: { admins: result.rows, pagination: result.pagination },
    };
  }

  async show(id: string): Promise<ApiResponse<Admin, 'admin'>> {
    const admin = await this.adminsRepository.findAdminById(id);
    if (!admin) throw new NotFoundException('Admin not found.');

    return { message: 'Admin detail retrived successfully.', data: { admin } };
  }

  async store(createAdminDto: CreateAdminDto): Promise<ApiResponse> {
    console.log({ createAdminDto });
    await this.adminsRepository.createAdmin({
      ...createAdminDto,
      password: await hashPassword(createAdminDto.password),
    });
    return { message: 'Admin created successfully' };
  }

  async update(
    id: string,
    updateAdminDto: UpdateAdminDto,
  ): Promise<ApiResponse> {
    const updateAdmin = await this.adminsRepository.updateAdmin(
      id,
      updateAdminDto,
    );

    if (!updateAdmin) throw new NotFoundException('Admin not found.');

    return { message: 'Admin updated successfully.' };
  }

  async delete(id: string): Promise<ApiResponse> {
    const deleteAdmin = await this.adminsRepository.deleteAdmin(id);

    if (!deleteAdmin) throw new NotFoundException('Admin not found.');

    return { message: 'Admin deleted successfully.' };
  }
}
