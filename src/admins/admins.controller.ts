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
import { AdminsService } from './admins.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Request as ExpressRequest } from 'express';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('superadmin', 'admin', 'staff')
export class AdminsController {
  constructor(private readonly adminsService: AdminsService) {}

  @Get()
  index(@Request() req: ExpressRequest) {
    const pagination = req.pagination;
    return this.adminsService.index(pagination);
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.adminsService.show(id);
  }

  @Post()
  create(@Body() createAdminDto: CreateAdminDto) {
    return this.adminsService.store(createAdminDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAdminDto: UpdateAdminDto) {
    return this.adminsService.update(id, updateAdminDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.adminsService.delete(id);
  }
}
