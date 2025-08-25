import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/mobile/create-post.dto';
import { UpdatePostDto } from './dto/mobile/update-post.dto';
import { PostsRepository } from './repositories/posts.repository';
import { ApiResponse } from 'src/common/interfaces/api-response.interface';
import { Post } from './schemas/post.schema';
import { PaginationParamsInterface } from 'src/common/helpers/pagination.builder';

@Injectable()
export class PostsService {
  constructor(private readonly postsRepository: PostsRepository) {}

  // Admin Sections
  async index(
    paginationParams: PaginationParamsInterface,
  ): Promise<ApiResponse<Post[], 'posts'>> {
    const result = await this.postsRepository.findAllPosts({
      paginationParams,
    });
    return {
      message: 'Post list retrived successfully.',
      data: { posts: result.rows, pagination: result.pagination },
    };
  }

  async show(id: string): Promise<ApiResponse<Post, 'post'>> {
    const post = await this.postsRepository.findPostById(id);

    if (!post) throw new NotFoundException('Post not found.');

    return { message: 'Post detail retrived successfully.', data: { post } };
  }

  async updatePostByAdmin({
    id,
    updatePostDto,
    adminId,
  }: {
    id: string;
    updatePostDto: UpdatePostDto;
    adminId: string;
  }) {
    const updatePost = await this.postsRepository.updatePostByAdmin({
      id,
      updatePostDto: { ...updatePostDto, admin: adminId },
    });

    if (!updatePost) throw new NotFoundException('Post not found.');

    return { message: 'Post updated successfully.' };
  }

  // User Sections
  async findAllPostsByUserId(
    id: string,
    pagination: PaginationParamsInterface,
  ): Promise<ApiResponse<Post[], 'posts'>> {
    const result = await this.postsRepository.findAllPostByUserId({
      id,
      paginationParams: pagination,
    });

    return {
      message: 'Post list retrived successfully.',
      data: { posts: result.rows, pagination: result.pagination },
    };
  }

  async findPostDetailByUserId(id: string): Promise<ApiResponse<Post, 'post'>> {
    const post = await this.postsRepository.findPostById(id);

    if (!post) throw new NotFoundException('Post not found.');

    return {
      message: 'Post detail retrived successfully.',
      data: { post },
    };
  }

  async createPostByUser(
    createPostDto: CreatePostDto,
    userId: string,
  ): Promise<ApiResponse> {
    await this.postsRepository.createPost({
      ...createPostDto,
      user: userId,
    } as CreatePostDto & { user: string });
    return { message: 'Post created successfully' };
  }

  async updatePostByUser(id: string, updatePostDto: UpdatePostDto) {
    const updatePost = await this.postsRepository.updatePost(id, updatePostDto);

    if (!updatePost) throw new NotFoundException('Post not found.');
    return { message: 'Post updated successfully.' };
  }

  async delete(id: string) {
    const deletePost = await this.postsRepository.deletePost(id);

    if (!deletePost) throw new NotFoundException('Post not found.');
    return { message: 'Post deleted successfully.' };
  }
}
