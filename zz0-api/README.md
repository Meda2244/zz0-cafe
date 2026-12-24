# Zz0 Café — API (`zz0-api`)

Node.js / Express 5 / MongoDB (Mongoose) backend for Zz0 Café.

## Run
1. Install packages: `npm install`
2. Copy `.env.example` to `.env` and fill in `PORT` (`5000`), `DATABASE_URL`, `ENVIRONMENT`, `JWT_SECRET`, and the seed account values (`ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `USER_NAME`, `USER_EMAIL`, `USER_PASSWORD`). `JWT_SECRET` is required and has no fallback.
3. Seed sample data (resets `menus`, `users`, and `reviews`): `npm run seed`
4. Start the server: `npm start` (runs on `http://localhost:5000`)

## Deployment

### Vercel
- Root Directory: `zz0-api`
- Environment variables: `DATABASE_URL`, `JWT_SECRET`, `ENVIRONMENT=production`
- Vercel auto-detects the Express app in `app.js`; `config/connectDB.js` caches the connection and `app.js` awaits it before handling requests (safe for serverless cold starts).

## Structure
- `features/<name>` — one folder per domain (`auth`, `users`, `menu`, `cart`, `orders`, `reservations`, `reviews`), each with `*.route.js`, `*.controller.js`, `*.service.js` and `*.model.js`
- `middlewares` — `auth`, `optionalAuth`, `role`, and the global error handler
- `utils` — shared helpers (`ApiFeatures`, `AppError`, field filtering, tokens)
- `config`, `data/menu.json`, `seed.js` — database config, sample menu and the seed script
- `public` — static error pages
- `zz0.postman_collection.json` — ready-made API requests

## Features & Routes
- `/auth` — signup, confirm-email, resend-otp, login, forgot-password, reset-password, me (GET/PATCH)
- `/users` — admin-only user list and lookup
- `/menu` — public menu listing/filtering/slug/id + admin CRUD & soft-delete
- `/cart` — per-device cart (`/:deviceId`, `/:deviceId/items`, `/:deviceId/items/:key`)
- `/orders` — place order from cart (`POST /`), user's orders (`GET /mine`), admin list & status updates (`GET /`, `PATCH /:id/status`)
- `/reservations` — availability, create (optional auth), lookup/cancel by reference, user's bookings (`GET /mine`), admin list (`GET /`)
- `/reviews` — public list + average rating (`GET /`), create review (optional auth, `POST /`), admin delete (`DELETE /:id`)

## Postman Collection
- **`zz0-localhost-5000.postman_collection.json`** — ready to import; every request points directly to `http://localhost:5000` (no `baseUrl` variable). Fill in the credential collection variables with your own seeded accounts before running: `newUserEmail`, `newUserPassword`, `userEmail`, `userPassword`, `adminEmail`, `adminPassword`, `newPassword`. Then run the folders top to bottom: login saves the token, and each request saves what the next one needs (`otp`, `resetToken`, `itemId`, `reference`, `orderId`, `reviewId`).
- `zz0.postman_collection.json` — same routes using a `{{baseUrl}}` variable instead of full URLs.

The collection variables (`token`, `itemId`, `reference`, etc.) update automatically when requests run in order. No real account credentials are stored in either collection.

## Accounts
`seed.js` reads the accounts from `.env`; there are no hardcoded credentials in the repository:
- **Admin:** `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- **User:** `USER_NAME` / `USER_EMAIL` / `USER_PASSWORD`

Passwords must be at least 8 characters. Do not commit your `.env` file.

## Note
There is no mail server, so email confirmation OTP codes and password reset tokens are returned directly in the API response for testing.
