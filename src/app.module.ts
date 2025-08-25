import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration';
import { RouterModule } from '@nestjs/core';
import { AdminsModule } from './admins/admins.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { OtpModule } from './otp/otp.module';
import { CategoryModule } from './category/category.module';
import { PostsModule as DashboardPostModule } from './posts/modules/dashboard/posts.module';
import { PostsModule as MobilePostModule } from './posts/modules/mobile/posts.module';
import { PaginationMiddleware } from './middlewares/pagination.middleware';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('database.url'),
      }),
    }),
    RouterModule.register([
      {
        path: 'api/v1',
        children: [
          {
            path: 'auth',
            module: AuthModule,
          },
          {
            path: 'file',
            module: UploadModule,
          },
        ],
      },
      {
        path: 'api/v1/dashboard',
        children: [
          {
            path: 'admins',
            module: AdminsModule,
          },
          {
            path: 'users',
            module: UsersModule,
          },
          {
            path: 'categories',
            module: CategoryModule,
          },
          {
            path: 'posts',
            module: DashboardPostModule,
          },
        ],
      },
      {
        path: 'api/v1/mobile',
        children: [
          {
            path: 'posts',
            module: MobilePostModule,
          },
        ],
      },
    ]),
    AdminsModule,
    UsersModule,
    OtpModule,
    AuthModule,
    CategoryModule,
    DashboardPostModule,
    MobilePostModule,
    UploadModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(PaginationMiddleware).forRoutes(
      {
        path: 'api/v1/dashboard/admins',
        method: RequestMethod.GET,
      },
      {
        path: 'api/v1/dashboard/users',
        method: RequestMethod.GET,
      },
      {
        path: 'api/v1/dashboard/categories',
        method: RequestMethod.GET,
      },
      {
        path: 'api/v1/dashboard/posts',
        method: RequestMethod.GET,
      },
    );
  }
}
