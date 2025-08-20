import { UserService } from './user.service';
import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserRequestDTO } from './dtos/user';
import { ApiDoc } from 'src/shared/DecoratorFactorySwagger';

@Controller('user')
export class UserController {
  constructor (private readonly userService:UserService) { }

  @Post()
  @ApiDoc({
    summary: "Cria um novo usuário",
    body: UserRequestDTO,
    successStatus: 201, 
    successDescription: 'Usuário criado com sucesso!'
  })
  async create(@Body() body: UserRequestDTO) {
    return this.userService.create(body);
  }
}
