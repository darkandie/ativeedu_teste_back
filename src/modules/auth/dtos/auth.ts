import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsEmail } from 'class-validator';

export class SignInDTO {
  @ApiProperty({ example: 'user@teste.com', description: 'E-mail do usuário' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '****', description: 'Senha do usuário' })
  @IsNotEmpty()
  password: string;
}