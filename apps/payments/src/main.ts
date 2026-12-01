import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { kafkaServerOptions } from '../../../libs/messaging/src/kafka.options';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    kafkaServerOptions('payments-service', 'payments-service-consumer'),
  );
  await app.listen();
  console.log('Payment Service connected to Kafka');
}

void bootstrap();
