import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('');
  await app.listen(Number(process.env.HTTP_PORT ?? 3000));
  console.log(`API Gateway listening on http://localhost:${process.env.HTTP_PORT ?? 3000}`);
}

void bootstrap();
