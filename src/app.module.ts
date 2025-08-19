import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { UserService } from './modules/user/user.service';
import { UserController } from './modules/user/user.controller';
import { UserModule } from './modules/user/user.module';
import { AuthService } from './modules/auth/auth.service';
import { AuthModule } from './modules/auth/auth.module';;
import { TaskModule } from './modules/task/task.module';
import { TaskService } from './modules/task/task.service';
import { TaskController } from './modules/task/task.controller';
import { AuthController } from './modules/auth/auth.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [UserModule, AuthModule, TaskModule, ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController, UserController, TaskController, AuthController],
  providers: [AppService, PrismaService, UserService, AuthService, TaskService],
})
export class AppModule {}
