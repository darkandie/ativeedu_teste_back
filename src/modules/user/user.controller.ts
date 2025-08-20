import { UserService } from './user.service';
import { Body, Controller, Get, Post } from '@nestjs/common';
import type { UserRequestDTO } from './dtos/user';

@Controller('user')
export class UserController {
  constructor (private readonly userService:UserService) { }

  @Get()
  async list() {
    return this.userService.list();
  }

  @Post()
  async create(@Body() body: UserRequestDTO) {
    return this.userService.create(body);
  }
}
