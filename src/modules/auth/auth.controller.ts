import { AuthService } from './auth.service';
import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { SignInDTO } from './dtos/auth';
import { ApiDoc } from 'src/shared/DecoratorFactorySwagger';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {};

  @Post()
  @ApiDoc({
    summary: "Faz o login na aplicação",
    body: SignInDTO,
    successStatus: 201, 
    successDescription: 'Logado com sucesso!'
  })
  async signin(@Body() body: SignInDTO) {
    return this.authService.signin(body);
  }
}
