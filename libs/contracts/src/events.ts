export interface CreateOrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderCommand {
  customerId: string;
  items: CreateOrderItem[];
}

export interface OrderCreatedEvent {
  eventId: string;
  eventType: 'orders.created';
  schemaVersion: 1;
  occurredAt: string;
  orderId: string;
  customerId: string;
  totalAmount: number;
  currency: 'INR';
}

export interface PaymentAuthorizedEvent {
  eventId: string;
  eventType: 'payments.authorized';
  schemaVersion: 1;
  occurredAt: string;
  orderId: string;
  paymentId: string;
  amount: number;
  currency: 'INR';
}

export interface OrderConfirmedEvent {
  eventId: string;
  eventType: 'orders.confirmed';
  schemaVersion: 1;
  occurredAt: string;
  orderId: string;
  customerId: string;
  totalAmount: number;
  currency: 'INR';
}
