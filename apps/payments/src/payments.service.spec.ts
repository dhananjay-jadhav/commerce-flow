import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PaymentsService } from './payments.service';

test('basic in-memory guard returns null for a duplicate order authorization', () => {
  const service = new PaymentsService();
  const first = service.authorize('order-1', 2500);
  const second = service.authorize('order-1', 2500);
  assert.ok(first);
  assert.equal(second, null);
});
