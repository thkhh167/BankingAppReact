# API

Base URL: `/api`. JSON errors use `{ "error": { "message": "..." } }`. Protected routes require `Authorization: Bearer <token>`.

## Health

`GET /health` returns `200` with `{ "status": "ok" }`.

## Authentication

### `POST /auth/register`

Body: `firstName`, `lastName`, `id`, `email`, `phone`, and `password`. Returns `201` with `{ token, user }`. New users start with balance `1000`. Duplicate ID/email returns `409`; validation failures return `400`.

### `POST /auth/login`

Body: `{ "id": "...", "password": "..." }`. Returns `{ token, user }`; invalid credentials return `401`.

### `GET /auth/me`

Returns `{ user }` for the authenticated session.

## Transfers

### `GET /transfers`

Returns `{ transfers }`, newest first. Each record contains sender, recipient, amount, direction (`sent` or `received`), counterparty, and timestamps.

### `POST /transfers`

Body: `{ "recipientId": "...", "amount": 25.5 }`. Returns `201` with `{ transfer }`. Rejects non-positive or over-precise amounts, self-transfer, missing recipients, and insufficient funds. Debit, credit, and record creation execute in one MongoDB transaction.

## Administration

### `GET /admin/users`

Requires an authenticated user whose ID equals `ADMIN_ID` (default `123`). Returns non-sensitive registered-user fields. Password hashes are excluded. Unauthorized sessions return `401`; non-admin users return `403`.
