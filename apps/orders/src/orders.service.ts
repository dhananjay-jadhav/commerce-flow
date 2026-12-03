import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateOrderCommand } from '@commerce-flow/contracts';

export type OrderStatus = 'PENDING_PAYMENT' | 'CONFIRMED';

export interface OrderRecord {
  orderId: string;
  customerId: string;
  totalAmount: number;
  currency: 'INR';
  status: OrderStatus;
  createdAt: string;
}

@Injectable()
export class OrdersService {
  private readonly orders = new Map<string, OrderRecord>();

  create(command: CreateOrderCommand): OrderRecord {
    const totalAmount = command.items.reduce(
      (total, item) => total + item.quantity * item.unitPrice,
      0,
    );
    const order: OrderRecord = {
      orderId: randomUUID(),
      customerId: command.customerId,
      totalAmount,
      currency: 'INR',
      status: 'PENDING_PAYMENT',
      createdAt: new Date().toISOString(),
    };
    this.orders.set(order.orderId, order);
    return order;
  }

  confirm(
    orderId: string,
  ): { order: OrderRecord; newlyConfirmed: boolean } | undefined {
    const order = this.orders.get(orderId);
    if (!order) return undefined;
    if (order.status === 'CONFIRMED') {
      return { order, newlyConfirmed: false };
    }
    order.status = 'CONFIRMED';
    return { order, newlyConfirmed: true };
  }

  findById(orderId: string): OrderRecord | undefined {
    return this.orders.get(orderId);
  }
}
