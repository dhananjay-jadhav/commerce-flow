import { test } from 'node:test';
import assert from 'node:assert/strict';
import { OrdersService } from './orders.service';

test('creates a pending order and calculates the item total', () => {
  const service = new OrdersService();
  const order = service.create({
    customerId: 'customer-001',
    items: [
      { productId: 'sku-1', quantity: 2, unitPrice: 1250 },
      { productId: 'sku-2', quantity: 1, unitPrice: 500 },
    ],
  });
  assert.equal(order.totalAmount, 3000);
  assert.equal(order.status, 'PENDING_PAYMENT');
  assert.equal(order.customerId, 'customer-001');
});

test('confirms a pending order and reports a new confirmation', () => {
  const service = new OrdersService();
  const order = service.create({ customerId: 'customer-001', items: [{ productId: 'sku-1', quantity: 1, unitPrice: 100 }] });
  const confirmation = service.confirm(order.orderId);

  assert.equal(confirmation?.order.status, 'CONFIRMED');
  assert.equal(confirmation?.newlyConfirmed, true);
});

test('does not transition an already confirmed order again', () => {
  const service = new OrdersService();
  const order = service.create({ customerId: 'customer-001', items: [{ productId: 'sku-1', quantity: 1, unitPrice: 100 }] });

  assert.equal(service.confirm(order.orderId)?.newlyConfirmed, true);
  const duplicateConfirmation = service.confirm(order.orderId);

  assert.equal(duplicateConfirmation?.order, order);
  assert.equal(duplicateConfirmation?.order.status, 'CONFIRMED');
  assert.equal(duplicateConfirmation?.newlyConfirmed, false);
});

test('returns undefined when confirming an unknown order', () => {
  const service = new OrdersService();

  assert.equal(service.confirm('missing-order'), undefined);
});
