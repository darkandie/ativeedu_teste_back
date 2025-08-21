import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { TaskCreateDTO, TaskStatus, TaskUpdateDTO } from './dtos/task';
import { Task } from 'generated/prisma';

@Injectable()
export class TaskService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: TaskCreateDTO) {
    const task = await this.prismaService.task.create({ data });

    return {
      id: task.id,
      title: task.title,
      description: task.description,
      userId: task.userId,
      status: task.status ?? 'PENDING'
    }
  }

  async getTasksByUser(userId: string): Promise<Task[]> {
    return this.prismaService.task.findMany({
      where: { userId },
    });
  }

  async updateTask(taskId: string, data: TaskUpdateDTO) {
    const task = await this.prismaService.task.findUnique({ where: { id: taskId } });

    if (!task) {
      throw new NotFoundException("Tarefa não encontrada.");
    }

    return this.prismaService.task.update({
      where: { id: taskId },
      data,
    });
  }

  async updateTaskStatus(taskId: string, status: TaskStatus) {
    return this.prismaService.task.update({
      where: { id: taskId },
      data: { status },
    });
  }

  async delete(id: string) {
    return this.prismaService.task.delete({
      where: { id },
    });
  }
}
