import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from '../../posts.service';
import { CreatePostDto } from '../../dto/mobile/create-post.dto';
import { UpdatePostDto } from '../../dto/mobile/update-post.dto';
import { Request as ExpressRequest } from 'express';
import { JwtAuthGuard } from 'src/guards/jwt.guard';

@Controller()
@UseGuards(JwtAuthGuard)
export class MobilePostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  index(@Request() req: ExpressRequest) {
    const userId = req.user!.sub;
    const pagination = req.pagination;
    return this.postsService.findAllPostsByUserId(userId, pagination);
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.postsService.findPostDetailByUserId(id);
  }

  @Post()
  create(@Body() createPostDto: CreatePostDto, @Request() req: ExpressRequest) {
    const userId = req.user!.sub;
    return this.postsService.createPostByUser(createPostDto, userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.updatePostByUser(id, updatePostDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.postsService.delete(id);
  }
}
