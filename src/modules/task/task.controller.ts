import { TaskService } from './task.service';
import { Body, Controller, Delete, Param, Patch, Post } from '@nestjs/common';
import { TaskCreateDTO, TaskStatus, TaskUpdateDTO } from './dtos/task';

@Controller('task')
export class TaskController {

  constructor(private readonly taskService:TaskService) {}

  @Post()
  async create(@Body() body: TaskCreateDTO) {
    return this.taskService.create(body);
  }

  @Patch(":id")
  async updateTask(@Param("id") id: string, @Body() body: TaskUpdateDTO) {
    return this.taskService.updateTask(id, body);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: TaskStatus,
  ) {
    return this.taskService.updateTaskStatus(id, status);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    return this.taskService.delete(id);
  }
}
