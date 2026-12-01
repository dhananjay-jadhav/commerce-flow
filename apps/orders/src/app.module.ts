import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { kafkaClientOptions } from '../../../libs/messaging/src/kafka.options';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

@Module({
  imports: [
    ClientsModule.register([
      { name: 'COMMERCE_EVENTS', ...kafkaClientOptions('orders-events-producer', 'orders-events-client') },
    ]),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class AppModule {}
