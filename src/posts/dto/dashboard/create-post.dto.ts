import {
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { PostStatus } from '../../schemas/post.schema';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsEnum(PostStatus)
  @IsOptional()
  status?: PostStatus;

  //   @IsMongoId()
  //   @IsNotEmpty()
  //   user: string; // userId

  @IsMongoId()
  @IsNotEmpty()
  category: string; // categoryId

  @IsOptional()
  @IsString()
  rejectedReason?: string;
}
