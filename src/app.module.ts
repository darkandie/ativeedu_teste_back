import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { UserService } from './modules/user/user.service';
import { UserController } from './modules/user/user.controller';
import { UserModule } from './modules/user/user.module';
import { AuthService } from './modules/auth/auth.service';
import { AuthModule } from './modules/auth/auth.module';
import { SController } from './module/s/s.controller';
import { TaskController } from './modules/task/task.controller';
import { TaskModule } from './modules/task/task.module';
import { TaskService } from './modules/task/task.service';
import { TaskController } from './modules/task/task.controller';

@Module({
  imports: [UserModule, AuthModule, TaskModule],
  controllers: [AppController, UserController, SController, TaskController],
  providers: [AppService, PrismaService, UserService, AuthService, TaskService],
})
export class AppModule {}
