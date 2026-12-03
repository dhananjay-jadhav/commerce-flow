import { Controller, Inject } from '@nestjs/common';
import { ClientKafka, MessagePattern, Payload, EventPattern } from '@nestjs/microservices';
import { CreateOrderCommand, OrderCreatedEvent, PaymentAuthorizedEvent } from '@commerce-flow/contracts';
import { newId } from '@commerce-flow/common';
import { OrdersService } from './orders.service';

@Controller()
export class OrdersController {
  constructor(
    @Inject(OrdersService) private readonly ordersService: OrdersService,
    @Inject('COMMERCE_EVENTS') private readonly events: ClientKafka,
  ) {}

  @MessagePattern('orders.create')
  async createOrder(@Payload() command: CreateOrderCommand) {
    const order = this.ordersService.create(command);
    const event: OrderCreatedEvent = {
      eventId: newId(), eventType: 'orders.created', schemaVersion: 1,
      occurredAt: new Date().toISOString(), orderId: order.orderId,
      customerId: order.customerId, totalAmount: order.totalAmount, currency: order.currency,
    };
    this.events.emit('orders.created', event);
    return order;
  }

  @EventPattern('payments.authorized')
  onPaymentAuthorized(@Payload() event: PaymentAuthorizedEvent): void {
    const confirmation = this.ordersService.confirm(event.orderId);
    if (!confirmation) {
      console.error(`Received payment authorization for unknown order ${event.orderId}`);
      return;
    }
    if (!confirmation.newlyConfirmed) return;
    const { order } = confirmation;
    this.events.emit('orders.confirmed', {
      eventId: newId(), eventType: 'orders.confirmed', schemaVersion: 1,
      occurredAt: new Date().toISOString(), orderId: order.orderId,
      customerId: order.customerId, totalAmount: order.totalAmount, currency: order.currency,
    });
  }
}
