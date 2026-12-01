import { Controller, Inject } from '@nestjs/common';
import { ClientKafka, EventPattern, Payload } from '@nestjs/microservices';
import { OrderCreatedEvent, PaymentAuthorizedEvent } from '@commerce-flow/contracts';
import { newId } from '@commerce-flow/common';
import { PaymentsService } from './payments.service';

@Controller()
export class PaymentsController {
  constructor(
    @Inject(PaymentsService) private readonly paymentsService: PaymentsService,
    @Inject('COMMERCE_EVENTS') private readonly events: ClientKafka,
  ) {}

  @EventPattern('orders.created')
  onOrderCreated(@Payload() event: OrderCreatedEvent): void {
    const payment = this.paymentsService.authorize(event.orderId, event.totalAmount);
    if (!payment) {
      console.warn(`Duplicate authorization request ignored for order ${event.orderId}`);
      return;
    }
    const authorized: PaymentAuthorizedEvent = {
      eventId: newId(), eventType: 'payments.authorized', schemaVersion: 1,
      occurredAt: new Date().toISOString(), orderId: payment.orderId,
      paymentId: payment.paymentId, amount: payment.amount, currency: event.currency,
    };
    this.events.emit('payments.authorized', authorized);
  }
}
