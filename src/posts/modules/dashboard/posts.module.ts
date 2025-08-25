import { Module } from '@nestjs/common';
import { PostsService } from '../../posts.service';
import { DashboardPostsController } from '../../controllers/dashboard/posts.controller';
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
  controllers: [DashboardPostsController],
  providers: [PostsService, PostsRepository],
})
export class PostsModule {}
