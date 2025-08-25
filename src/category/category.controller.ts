import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Request as ExpressRequest } from 'express';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('superadmin', 'admin', 'staff')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  index(@Request() req: ExpressRequest) {
    const pagination = req.pagination;
    return this.categoryService.index(pagination);
  }

  @Get(':id/check-post')
  checkCategoryUseInPost(@Param('id') id: string) {
    return this.categoryService.checkCateogryUseInPost(id);
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.categoryService.show(id);
  }

  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.store(createCategoryDto);
  }

  @Patch(':id/request-delete')
  requestCategoryDelete(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @Request() req: ExpressRequest,
  ) {
    const adminId = req.user!.sub;

    return this.categoryService.requestCategoryDelete(
      id,
      updateCategoryDto,
      adminId,
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoryService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.categoryService.delete(id);
  }
}
