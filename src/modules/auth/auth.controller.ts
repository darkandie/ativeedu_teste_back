import { AuthService } from './auth.service';
import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import type { SignInDTO } from './dtos/auth';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {};

  @Post()
  async signin(@Body() body: SignInDTO) {
    return this.authService.signin(body);
  }
}
