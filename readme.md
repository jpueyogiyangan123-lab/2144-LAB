# E-Commerce & Logistics Backend API

Express + TypeScript backend for the e-commerce/logistics lab. Uses raw SQL with `pg`, no ORM.

## Setup

1. Install dependencies

```
npm install
```

2. Create a Postgres database and run the setup script to create/populate the tables:

```
psql -U <your_user> -d <your_db> -f sql/setup.sql
```

3. Create a `.env` file in the project root with your DB connection info:

```
PGHOST=localhost
PGPORT=5432
PGDATABASE=your_db_name
PGUSER=your_db_user
PGPASSWORD=your_db_password
PORT=3000
```

4. Run the server

```
npm run dev
```

The API will be running at `http://localhost:3000/api/v1`.

## Build for production

```
npm run build
npm start
```

## Notes

- All endpoints are prefixed with `/api/v1`.
- No table joins are used, per the assignment constraint.
- All queries are parameterized ($1, $2, ...) to avoid SQL injection.
