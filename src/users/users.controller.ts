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
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Request as ExpressRequest } from 'express';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('superadmin', 'admin', 'staff')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  index(@Request() req: ExpressRequest) {
    const pagination = req.pagination;
    return this.usersService.index(pagination);
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.usersService.show(id);
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.store(createUserDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
