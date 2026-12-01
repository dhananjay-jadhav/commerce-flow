# API Gateway

## Responsibility
Exposes HTTP endpoints and forwards commands to owning services.

## Current endpoints
- `GET /health`
- `POST /orders`

## Current limitations
- No authentication or rate limiting.
- Kafka request/reply is used for the demo order-creation command.
- No API versioning or OpenAPI document yet.
