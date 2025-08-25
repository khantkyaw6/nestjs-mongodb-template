import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PostStatus } from 'src/posts/schemas/post.schema';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @IsOptional()
  @IsEnum(PostStatus, {
    message: 'Post status must be either pending, approved or rejected.',
  })
  status?: PostStatus;

  @IsString()
  @IsOptional()
  admin?: string;
}
