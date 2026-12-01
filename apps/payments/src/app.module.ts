import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { kafkaClientOptions } from '../../../libs/messaging/src/kafka.options';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  imports: [
    ClientsModule.register([
      { name: 'COMMERCE_EVENTS', ...kafkaClientOptions('payments-events-producer', 'payments-events-client') },
    ]),
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class AppModule {}
