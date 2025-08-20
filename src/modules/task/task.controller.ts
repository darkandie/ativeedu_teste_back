import { TaskService } from './task.service';
import { Body, Controller, Delete, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { TaskCreateDTO, TaskStatus, TaskUpdateDTO, UpdateTaskStatusDto } from './dtos/task';
import { AuthGuard } from '../auth/auth.guard';
import { ApiDoc } from 'src/shared/DecoratorFactorySwagger';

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
