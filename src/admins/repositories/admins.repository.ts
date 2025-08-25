import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Admin } from '../schemas/admin.schema';
import { Model } from 'mongoose';
import { CreateAdminDto } from '../dto/create-admin.dto';
import { UpdateAdminDto } from '../dto/update-admin.dto';
import {
  paginationBuilder,
  PaginationParamsInterface,
} from 'src/common/helpers/pagination.builder';
import { PaginationRepositoryResponse } from 'src/common/interfaces/api-response.interface';

@Injectable()
export class AdminsRepository {
  constructor(
    @InjectModel(Admin.name) private readonly adminModel: Model<Admin>,
  ) {}

  async findAllAdmins({
    paginationParams,
  }: {
    paginationParams: PaginationParamsInterface;
  }): Promise<PaginationRepositoryResponse<Admin[]>> {
    const { page, limit } = paginationParams;
    const [admins, totalAdmins] = await Promise.all([
      this.adminModel
        .find()
        .limit(limit)
        .skip(limit * page)
        .sort({ createdAt: -1 })
        .select('-__v -createdAt -updatedAt -password')
        .lean(),
      this.adminModel.countDocuments(),
    ]);

    const pagination = paginationBuilder({
      page,
      limit,
      foundResult: admins.length,
      totalResult: totalAdmins,
    });

    return {
      rows: admins ?? [],
      pagination,
    };
  }

  async findAdminById(id: string): Promise<Admin | null> {
    return await this.adminModel
      .findById(id)
      .select('-__v -createdAt -updatedAt');
  }

  async createAdmin(createAdminDto: CreateAdminDto): Promise<Admin> {
    const newAdmin = new this.adminModel(createAdminDto);
    return newAdmin.save();
  }

  async updateAdmin(
    id: string,
    updateAdminDto: UpdateAdminDto,
  ): Promise<Admin | null> {
    return await this.adminModel.findByIdAndUpdate(id, updateAdminDto);
  }

  async deleteAdmin(id: string): Promise<Admin | null> {
    return await this.adminModel.findByIdAndDelete(id);
  }
}
