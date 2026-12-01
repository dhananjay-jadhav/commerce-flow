# HTTP API Contracts

## POST /orders

Request:
```json
{
  "customerId": "customer-001",
  "items": [
    { "productId": "sku-001", "quantity": 2, "unitPrice": 1250 }
  ]
}
```

The starter returns the created order representation. Validation, currency representation, pricing authority, authentication and error schema are intentionally incomplete and will be developed in exercises.
