import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class UserRequestDTO {
  @ApiProperty({ example: 'Nome do novo usuário', description: 'Define o nome do usuário.' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'user@teste.com', description: 'E-mail do usuário' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '****', description: 'Senha do usuário' })
  @IsNotEmpty()
  password: string;
}