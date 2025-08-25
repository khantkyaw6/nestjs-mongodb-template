import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Category } from '../schemas/category.schema';
import { Model } from 'mongoose';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import {
  paginationBuilder,
  PaginationParamsInterface,
} from 'src/common/helpers/pagination.builder';
import { PaginationRepositoryResponse } from 'src/common/interfaces/api-response.interface';
import { Post } from 'src/posts/schemas/post.schema';

@Injectable()
export class CategoryRepository {
  constructor(
    @InjectModel(Category.name) private readonly categoryModel: Model<Category>,
    @InjectModel(Post.name) private readonly postModel: Model<Post>,
  ) {}

  async findAllCategories({
    paginationParams,
  }: {
    paginationParams: PaginationParamsInterface;
  }): Promise<PaginationRepositoryResponse<Category[]>> {
    const { page, limit } = paginationParams;
    const [categories, totalCategories] = await Promise.all([
      this.categoryModel
        .find()
        .sort({ createdAt: -1 })
        .select('-__v -updatedAt'),
      this.categoryModel.countDocuments(),
    ]);

    const pagination = paginationBuilder({
      page,
      limit,
      foundResult: categories.length,
      totalResult: totalCategories,
    });

    return {
      rows: categories ?? [],
      pagination,
    };
  }

  async findCategoryById(id: string): Promise<Category | null> {
    return await this.categoryModel
      .findById(id)
      .populate([{ path: 'admin', select: 'name' }])
      .lean();
  }

  async createCategory(
    createCategoryDto: CreateCategoryDto,
  ): Promise<Category> {
    const newCategory = new this.categoryModel(createCategoryDto);
    return newCategory.save();
  }

  async updateCategory(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category | null> {
    return await this.categoryModel.findByIdAndUpdate(id, updateCategoryDto);
  }

  async deleteCategory(id: string): Promise<Category | null> {
    const session = await this.categoryModel.db.startSession();

    const checkCategory = await this.findCategoryById(id);
    if (!checkCategory) return checkCategory;

    try {
      session.startTransaction();
      await this.postModel.deleteMany({ category: id }, { session });
      const deleteCategory = await this.categoryModel.findByIdAndDelete(id, {
        session,
      });
      // Commit transaction
      await session.commitTransaction();
      return deleteCategory;
    } catch (error) {
      console.log('error', error);
      await session.abortTransaction();
      throw error;
    } finally {
      await session.endSession();
    }
  }

  async checkCategoryUseInPost(id: string): Promise<Post[] | null> {
    return await this.postModel
      .find({ category: id })
      .populate([{ path: 'category', select: 'name' }])
      .lean();
  }

  async requestCategoryDelete(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category | null> {
    return await this.categoryModel.findByIdAndUpdate(id, updateCategoryDto);
  }
}
