import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { kafkaClientOptions } from '../../../libs/messaging/src/kafka.options';
import { HealthController } from './health.controller';
import { OrdersHttpController } from './orders-http.controller';

@Module({
  imports: [
    ClientsModule.register([
      { name: 'ORDERS_SERVICE', ...kafkaClientOptions('api-gateway', 'api-gateway-client') },
    ]),
  ],
  controllers: [HealthController, OrdersHttpController],
})
export class AppModule {}
