import { TaskService } from './task.service';
import { BadRequestException, Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { TaskCreateDTO, TaskStatus, TaskUpdateDTO, UpdateTaskStatusDto } from './dtos/task';
import { AuthGuard } from '../auth/auth.guard';
import { ApiDoc } from 'src/shared/DecoratorFactorySwagger';
import { Task } from 'generated/prisma';

@UseGuards(AuthGuard)
@Controller('task')
export class TaskController {

  constructor(private readonly taskService:TaskService) {}

  @Post()
  @ApiDoc({
    summary: "Cria uma nova task",
    body: TaskCreateDTO,
    successStatus: 201, 
    successDescription: 'Task criada com sucesso!'
  })
  async create(@Body() body: TaskCreateDTO) {
    return this.taskService.create(body);
  }

  @Get()
  async getTasks(@Query('userId') userId: string): Promise<Task[]> {
    if (!userId) {
      throw new BadRequestException('Parâmetro userId é obrigatório');
    }
    return this.taskService.getTasksByUser(userId);
  }
  
  @Patch(":id")
  @ApiDoc({
    summary: "Edita os dados de uma task",
    body: TaskUpdateDTO,
    successStatus: 201, 
    successDescription: 'Task editada com sucesso!'
  })
  async updateTask(@Param("id") id: string, @Body() body: TaskUpdateDTO) {
    return this.taskService.updateTask(id, body);
  }

  @Patch(':id/status')
  @ApiDoc({
    summary: "Edita o status de uma task",
    body: UpdateTaskStatusDto,
    successStatus: 201,
    successDescription: "Status alterado com sucesso!",
  })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: TaskStatus,
  ) {
    return this.taskService.updateTaskStatus(id, status);
  }

  @Delete(':id')
  @ApiDoc({
    summary: "Deleta uma task",
    successStatus: 201, 
    successDescription: 'Task deletada com sucesso!'
  })
  async deleteTask(@Param('id') id: string) {
    return this.taskService.delete(id);
  }
}
