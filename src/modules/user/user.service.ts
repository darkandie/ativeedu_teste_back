import { Injectable, UnauthorizedException } from '@nestjs/common';''
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserRequestDTO } from './dtos/user';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async list () {
    const users = await this.prismaService.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        tasks: true
      },
    });
    return users;
  }

  async create(data: UserRequestDTO) {
    const userAlreadyExists =  await this.prismaService.user.findUnique({
      where: {
        email: data.email
      }
    })

    if(userAlreadyExists) {
      throw new UnauthorizedException('Usuário já existe.')
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prismaService.user.create({ data: {
      ...data,
      password: hashedPassword
    } });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt
    };
  }
}
