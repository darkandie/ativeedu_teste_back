import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
                     .setTitle('Api Ativeedu App')
                     .setDescription('Documentação da api')
                     .setVersion('V1')
                     .addBearerAuth()
                     .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();
  await app.listen(3000, '0.0.0.0');
}
bootstrap();
