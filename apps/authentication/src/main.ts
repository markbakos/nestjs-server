import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { AuthModule } from './authentication.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.AUTH_TCP_HOST || '0.0.0.0',
        port: Number(process.env.AUTH_TCP_PORT) || 4000,
      },
    },
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  await app.listen();
  console.log(
    `Auth microservice listening on TCP ${process.env.AUTH_TCP_HOST || '0.0.0.0'}:${
      process.env.AUTH_TCP_PORT || 4000
    }`,
  );
}
bootstrap();
