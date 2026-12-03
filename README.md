# Zomato Microservices

Event-driven food delivery microservices built with Node.js, Express, PostgreSQL, MongoDB, and RabbitMQ.

## Architecture

- **API Gateway** (`api-gateway`, port `4000`): Routes `/api/auth`, `/api/orders`, and `/api/restaurants` via `http-proxy-middleware`.
- **User & Order Service** (`services/user-order-service`, port `5001`): JWT authentication and order lifecycle backed by PostgreSQL; publishes `order.created` and `order.cancelled` events to RabbitMQ (`order_events` queue).
- **Restaurant Service** (`services/restaurant-service`, port `5002`): Restaurant and food menu management backed by MongoDB; consumes `order_events` from RabbitMQ.

## Setup

1. Copy each `.env.example` to `.env` and fill in your credentials:
   - `api-gateway/.env`
   - `services/user-order-service/.env`
   - `services/restaurant-service/.env`
2. Install dependencies in each service directory:
   ```sh
   cd api-gateway && npm install
   cd ../services/user-order-service && npm install
   cd ../restaurant-service && npm install
   ```
3. Start all services (ensure PostgreSQL and MongoDB are running):
   ```sh
   cd services/user-order-service && npm start
   cd services/restaurant-service && npm start
   cd api-gateway && npm start
   ```

## API Routes (via Gateway `:4000`)

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders` (Bearer token)
- `GET /api/orders` (Bearer token)
- `GET /api/orders/:id` (Bearer token)
- `PATCH /api/orders/:id/cancel` (Bearer token)
- `POST /api/restaurants/rest`
- `GET /api/restaurants`
- `GET /api/restaurants/:id`
- `POST /api/restaurants/:restaurantId/foods`
- `GET /api/restaurants/:restaurantId/foods`
