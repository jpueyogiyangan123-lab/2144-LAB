# E-Commerce & Logistics Backend API

Express + TypeScript backend for the E-Commerce & Logistics hands-on lab. All database access goes through raw parameterized SQL via `pg` — no ORM, no query builder, and no multi-table joins (per the assignment constraint).

## Tech Stack

- **Language:** TypeScript
- **Server:** Express
- **Database driver:** node-postgres (`pg`)
- **Database:** PostgreSQL

## Setup

### 1. Install dependencies

```
npm install
```

### 2. Create the database

Create a PostgreSQL database, then run the setup script to build and populate the tables (`customer`, `orders`, `product`, `order_item`, `vendor`, `supplies`):

```
psql -U <your_user> -d <your_db> -f sql/setup.sql
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```
PGHOST=localhost
PGPORT=5432
PGDATABASE=your_db_name
PGUSER=your_db_user
PGPASSWORD=your_db_password
PORT=3000
```

### 4. Run the server

```
npm run dev
```

The API will be available at `http://localhost:3000/api/v1`.

### Build for production

```
npm run build
npm start
```

## API Reference

All endpoints are prefixed with `/api/v1` and exchange `application/json`. All queries are parameterized (`$1`, `$2`, ...) and route handlers wrap database calls in try/catch, returning `400`/`404`/`500` as appropriate.

### Customers (`/api/v1/customers`)

| Method | Path | Description |
|---|---|---|
| GET | `/` | List all customers |
| GET | `/:id` | Get a customer by `customer_id` (404 if missing) |
| POST | `/` | Create a customer — body: `customer_id`, `customer_name`, `city`, `membership_level` |
| PUT | `/:id` | Update a customer's `city` and/or `membership_level` |
| DELETE | `/:id` | Delete a customer |

### Products (`/api/v1/products`)

| Method | Path | Description |
|---|---|---|
| GET | `/` | List all products; optional `?category=` filter |
| GET | `/:id` | Get a product by `product_id` |
| POST | `/` | Create a product — body: `product_id`, `product_name`, `category`, `unit_price` |
| PATCH | `/:id/price` | Update a product's `unit_price` |

### Orders (`/api/v1/orders`)

| Method | Path | Description |
|---|---|---|
| GET | `/` | List all orders |
| GET | `/customer/:customerId` | List orders for a specific customer |
| POST | `/` | Create an order — body: `order_id`, `customer_id`, `order_date`, `shipping_city` |
| DELETE | `/:id` | Delete an order |

### Order Items (`/api/v1/order-items`)

| Method | Path | Description |
|---|---|---|
| GET | `/:orderId` | List line items for an order |
| POST | `/` | Add a line item — body: `order_id`, `product_id`, `quantity`, `discount` |

### Vendors (`/api/v1/vendors`)

| Method | Path | Description |
|---|---|---|
| GET | `/` | List all vendors |

### Supplies (`/api/v1/supplies`)

| Method | Path | Description |
|---|---|---|
| GET | `/vendor/:vendorId` | List stock entries for a vendor |
| PUT | `/:vendorId/:productId` | Update `stock_quantity` for a vendor/product pair |

## Project Structure

```
src/
  db.ts              # pg.Pool connection setup
  server.ts          # Express app + route mounting
  routes/            # One router per resource
  utils/
    handleDbError.ts # Shared DB error -> HTTP status mapping
sql/
  setup.sql          # DDL + sample data
```

## Notes

- No table joins are used anywhere, per the assignment constraint — related data is fetched with sequential single-table queries.
- All SQL uses parameterized values to prevent SQL injection.
