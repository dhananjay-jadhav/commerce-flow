import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { OrderConfirmedEvent } from '../../../libs/contracts/src/events';

@Controller()
export class NotificationsController {
  @EventPattern('orders.confirmed')
  onOrderConfirmed(@Payload() event: OrderConfirmedEvent): void {
    // Simulated notification delivery. Provider integration and durable retries are future exercises.
    console.log(`[notification] Order ${event.orderId} confirmed for customer ${event.customerId}`);
  }
}
