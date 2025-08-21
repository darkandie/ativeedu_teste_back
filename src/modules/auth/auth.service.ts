import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDTO } from './dtos/auth';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor (
    private readonly prismaService: PrismaService, 
    private readonly jwtService: JwtService
  ) {};

  async signin(data: SignInDTO) {
    const user =  await this.prismaService.user.findUnique({
      where: {
        email: data.email
      }
    })

    if(!user) {
      throw new UnauthorizedException('Credenciais inválidas.')
    }

    const passwordMatch = await bcrypt.compare(data.password, user.password);

    if(!passwordMatch) {
      throw new UnauthorizedException('Credenciais inválidas.')
    }

    const accessToken = await this.jwtService.signAsync({ 
      id: user.id, 
      name: user.name,
      email: user.email 
    })

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    };
  }
}
