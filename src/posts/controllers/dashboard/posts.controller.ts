import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from '../../posts.service';
import { UpdatePostDto } from '../../dto/dashboard/update-post.dto';
import { Request as ExpressRequest } from 'express';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('superadmin', 'admin', 'staff')
export class DashboardPostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  index(@Request() req: ExpressRequest) {
    const pagination = req.pagination;
    return this.postsService.index(pagination);
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.postsService.show(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
    @Request() req: ExpressRequest,
  ) {
    const adminId = req.user!.sub;
    return this.postsService.updatePostByAdmin({
      id,
      updatePostDto,
      adminId,
    });
  }
}
