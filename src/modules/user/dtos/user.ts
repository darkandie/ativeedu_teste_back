import { IsEmail, IsNotEmpty } from 'class-validator';

export class UserRequestDTO {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;
}