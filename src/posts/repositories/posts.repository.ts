import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Post } from '../schemas/post.schema';
import { Model } from 'mongoose';
import { CreatePostDto } from '../dto/mobile/create-post.dto';
import { UpdatePostDto } from '../dto/mobile/update-post.dto';
import { UpdatePostDto as DashboardUpdatePostDto } from '../dto/dashboard/update-post.dto';
import {
  paginationBuilder,
  PaginationParamsInterface,
} from 'src/common/helpers/pagination.builder';
import { PaginationRepositoryResponse } from 'src/common/interfaces/api-response.interface';

@Injectable()
export class PostsRepository {
  constructor(
    @InjectModel(Post.name) private readonly postModel: Model<Post>,
  ) {}

  async findAllPosts({
    paginationParams,
  }: {
    paginationParams: PaginationParamsInterface;
  }): Promise<PaginationRepositoryResponse<Post[]>> {
    const { page, limit } = paginationParams;

    const [posts, totalPosts] = await Promise.all([
      this.postModel
        .find()
        .limit(limit)
        .skip(limit * page)
        .select('-__v -updatedAt')
        .populate([
          {
            path: 'user',
            select: 'name',
          },
          {
            path: 'category',
            select: 'title description',
          },
          {
            path: 'admin',
            select: 'name email',
          },
        ])
        .sort({ createdAt: -1 }),
      this.postModel.countDocuments(),
    ]);

    const pagination = paginationBuilder({
      limit,
      page,
      totalResult: totalPosts,
      foundResult: posts.length,
    });

    return {
      rows: posts ?? [],
      pagination,
    };
  }

  async findPostById(id: string): Promise<Post | null> {
    return await this.postModel
      .findById(id)
      .populate([
        {
          path: 'user',
          select: 'name',
        },
        {
          path: 'category',
          select: 'title description',
        },
        {
          path: 'admin',
          select: 'name email',
        },
      ])
      .select('-__v -updatedAt');
  }

  async findAllPostByUserId({
    id,
    paginationParams,
  }: {
    id: string;
    paginationParams: PaginationParamsInterface;
  }): Promise<PaginationRepositoryResponse<Post[]>> {
    const { page, limit } = paginationParams;

    const [posts, totalPosts] = await Promise.all([
      this.postModel
        .find({ user: id })
        .limit(limit)
        .skip(limit * page)
        .select('-__v -updatedAt')
        .populate([
          {
            path: 'user',
            select: 'name',
          },
          {
            path: 'category',
            select: 'title description',
          },
        ])
        .sort({ createdAt: -1 }),
      this.postModel.countDocuments({ user: id }),
    ]);
    const pagination = paginationBuilder({
      page,
      limit,
      totalResult: totalPosts,
      foundResult: posts.length,
    });

    return {
      rows: posts ?? [],
      pagination,
    };
  }

  async createPost(createPostDto: CreatePostDto): Promise<Post> {
    const newPost = new this.postModel(createPostDto);
    return newPost.save();
  }

  async updatePost(
    id: string,
    updatePostDto: UpdatePostDto,
  ): Promise<Post | null> {
    return await this.postModel.findByIdAndUpdate(id, updatePostDto);
  }

  async updatePostByAdmin({
    id,
    updatePostDto,
  }: {
    id: string;
    updatePostDto: DashboardUpdatePostDto & { admin: string };
  }): Promise<Post | null> {
    return await this.postModel.findByIdAndUpdate(id, updatePostDto);
  }

  async deletePost(id: string): Promise<Post | null> {
    return await this.postModel.findByIdAndDelete(id);
  }
}
