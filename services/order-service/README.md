Order Service (prototype)

Overview
- Small Express service that handles Orders and Transactions against the shared `finmark` MySQL database.
- Designed to be a standalone microservice suitable for containerization.

Files
- `index.js` - Express app & routes registration
- `db.js` - MySQL connection pool (mysql2/promise)
- `routes/orders.js` - Create / list / fetch orders
- `routes/transactions.js` - Process transactions (uses DB transaction)
- `.env.example` - Example environment variables
- `Dockerfile` - Container image

Run locally
1. Copy `.env.example` -> `.env` and set DB credentials
2. Install and run:

```bash
cd services/order-service
npm install
npm start
```

Health
- `GET /health` returns { status: 'ok' }

APIs
- `GET /orders` list orders
- `GET /orders/:id` fetch a single order
- `POST /orders` create { user_id, order_total }
- `POST /orders/:id/transactions` process transaction { amount, method }

Notes
- Transaction processing writes an event stub JSON file to `EVENTS_DIR` (default `services/order-service/events/`). Replace this with your message broker in production.
