import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsEnum, IsNotEmpty } from "class-validator";

export enum TaskStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  TESTING = "TESTING",
  DONE = "DONE",
}

export class UpdateTaskStatusDto {
  @ApiProperty({ enum: TaskStatus })
  @IsEnum(TaskStatus)
  status: TaskStatus;
}

export class TaskCreateDTO {
  @ApiProperty({ example: 'Titulo da task', description: 'Adiciona o nome na task.' })
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Descrição da task', description: 'Descrição do que deve ser feito com a task.' })
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: '000001', description: 'Id do usuário que está criando a task.' })
  @IsNotEmpty()
  userId: string; 

  @ApiProperty({ example: 'PENDING', description: 'Define o status atual da task' })
  @IsNotEmpty()
  status: TaskStatus;
}

export class TaskUpdateDTO {
  @ApiProperty({ example: 'Titulo da task', description: 'Adiciona o nome na task.' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 'Descrição da task', description: 'Descrição do que deve ser feito com a task.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'PENDING', description: 'Define o status atual da task' })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}