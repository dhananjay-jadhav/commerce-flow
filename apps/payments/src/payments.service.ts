import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

@Injectable()
export class PaymentsService {
  // Deliberately in-memory and single-process only. Replace with durable storage in a later exercise.
  private readonly processedOrders = new Set<string>();

  authorize(orderId: string, amount: number): { paymentId: string; orderId: string; amount: number } | null {
    if (this.processedOrders.has(orderId)) return null;
    this.processedOrders.add(orderId);
    return { paymentId: randomUUID(), orderId, amount };
  }
}
