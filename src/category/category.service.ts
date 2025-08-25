import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryRepository } from './repositories/category.repository';
import { ApiResponse } from 'src/common/interfaces/api-response.interface';
import { Category } from './schemas/category.schema';
import { PaginationParamsInterface } from 'src/common/helpers/pagination.builder';
import { Post } from 'src/posts/schemas/post.schema';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async index(
    paginationParams: PaginationParamsInterface,
  ): Promise<ApiResponse<Category[], 'categories'>> {
    const result = await this.categoryRepository.findAllCategories({
      paginationParams,
    });

    return {
      message: 'Category list retrived successfully.',
      data: { categories: result.rows, pagination: result.pagination },
    };
  }

  async show(id: string): Promise<ApiResponse<Category, 'category'>> {
    const category = await this.categoryRepository.findCategoryById(id);

    if (!category) throw new NotFoundException('Category not found.');

    return {
      message: 'Category detail retrived successfully.',
      data: { category },
    };
  }

  async store(createCategoryDto: CreateCategoryDto): Promise<ApiResponse> {
    await this.categoryRepository.createCategory(createCategoryDto);

    return {
      message: 'Category created successfully.',
    };
  }

  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<ApiResponse> {
    const updateCategory = await this.categoryRepository.updateCategory(
      id,
      updateCategoryDto,
    );

    if (!updateCategory) throw new NotFoundException('Category not found.');

    return {
      message: 'Category updated successfully.',
    };
  }

  async delete(id: string): Promise<ApiResponse> {
    const deleteCategory = await this.categoryRepository.deleteCategory(id);

    if (!deleteCategory) throw new NotFoundException('Category not found.');
    return {
      message: 'Category deleted successfully.',
    };
  }

  async checkCateogryUseInPost(
    id: string,
  ): Promise<ApiResponse<Post[], 'post'>> {
    const categoryUseInPost =
      await this.categoryRepository.checkCategoryUseInPost(id);
    console.log({ categoryUseInPost });
    return {
      message: 'Cateogry usage checked successfully.',
      data: {
        post: categoryUseInPost ?? [],
      },
    };
  }

  async requestCategoryDelete(
    id: string,
    updateCategory: UpdateCategoryDto,
    adminId: string,
  ): Promise<ApiResponse> {
    await this.categoryRepository.requestCategoryDelete(id, {
      ...updateCategory,
      admin: adminId,
    } as UpdateCategoryDto & { admin: string });
    return {
      message: 'Category delete requested successfully.',
    };
  }
}
