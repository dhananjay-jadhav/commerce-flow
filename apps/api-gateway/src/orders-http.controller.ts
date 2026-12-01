import { Body, Controller, Inject, OnModuleInit, Post } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateOrderCommand } from '../../../libs/contracts/src/events';

@Controller('orders')
export class OrdersHttpController implements OnModuleInit {
  constructor(@Inject('ORDERS_SERVICE') private readonly ordersClient: ClientKafka) {}

  onModuleInit(): void {
    this.ordersClient.subscribeToResponseOf('orders.create');
  }

  @Post()
  async createOrder(@Body() command: CreateOrderCommand): Promise<unknown> {
    // Learning scaffold: validation, auth, rate limiting and DTO hardening are future exercises.
    await this.ordersClient.connect();
    return firstValueFrom(this.ordersClient.send('orders.create', command));
  }
}
