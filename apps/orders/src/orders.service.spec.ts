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

test('confirms an existing order', () => {
  const service = new OrdersService();
  const order = service.create({ customerId: 'customer-001', items: [{ productId: 'sku-1', quantity: 1, unitPrice: 100 }] });
  assert.equal(service.confirm(order.orderId)?.status, 'CONFIRMED');
});
