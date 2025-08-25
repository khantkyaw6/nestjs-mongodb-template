import { Module } from '@nestjs/common';
import { PostsService } from '../../posts.service';
import { MobilePostsController } from '../../controllers/mobile/posts.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostSchema } from '../../schemas/post.schema';
import { PostsRepository } from '../../repositories/posts.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Post.name,
        schema: PostSchema,
      },
    ]),
  ],
  controllers: [MobilePostsController],
  providers: [PostsService, PostsRepository],
})
export class PostsModule {}
