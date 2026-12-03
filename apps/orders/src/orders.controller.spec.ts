import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { ClientKafka } from '@nestjs/microservices';
import type { PaymentAuthorizedEvent } from '@commerce-flow/contracts';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

function createController() {
  const emitted: Array<{ topic: string; event: unknown }> = [];
  const service = new OrdersService();
  const events = {
    emit(topic: string, event: unknown) {
      emitted.push({ topic, event });
    },
  } as unknown as ClientKafka;

  return { controller: new OrdersController(service, events), emitted, service };
}

function paymentAuthorized(orderId: string): PaymentAuthorizedEvent {
  return {
    eventId: 'payment-event-001',
    eventType: 'payments.authorized',
    schemaVersion: 1,
    occurredAt: new Date().toISOString(),
    orderId,
    paymentId: 'payment-001',
    amount: 100,
    currency: 'INR',
  };
}

test('emits one confirmation for the first payment authorization', () => {
  const { controller, emitted, service } = createController();
  const order = service.create({
    customerId: 'customer-001',
    items: [{ productId: 'sku-1', quantity: 1, unitPrice: 100 }],
  });

  controller.onPaymentAuthorized(paymentAuthorized(order.orderId));

  assert.equal(emitted.length, 1);
  assert.equal(emitted[0].topic, 'orders.confirmed');
});

test('does not emit another confirmation for duplicate authorization', () => {
  const { controller, emitted, service } = createController();
  const order = service.create({
    customerId: 'customer-001',
    items: [{ productId: 'sku-1', quantity: 1, unitPrice: 100 }],
  });
  const event = paymentAuthorized(order.orderId);

  controller.onPaymentAuthorized(event);
  controller.onPaymentAuthorized(event);

  assert.equal(emitted.length, 1);
  assert.equal(emitted[0].topic, 'orders.confirmed');
});

test('does not emit a confirmation for an unknown order authorization', () => {
  const { controller, emitted } = createController();

  controller.onPaymentAuthorized(paymentAuthorized('missing-order'));

  assert.equal(emitted.length, 0);
});
