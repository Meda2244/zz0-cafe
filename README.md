# Zz0 Café — Full-Stack Project

A café ordering and table-reservation web app built with Angular and Node.js/Express, backed by MongoDB Atlas.

## Project Structure

- `zz0-api/` — Express 5 REST API with Mongoose models, auth (JWT), menu, cart, orders, reservations, reviews and users (port `5000`).
- `zz0-angular/` — Angular 22 standalone frontend with public pages, auth pages, user profile/cart/checkout and admin dashboard (port `4200`).

## Run Locally

### 1. API

```bash
cd zz0-api
npm install
# copy .env.example to .env and fill in all values, including your own
# DATABASE_URL, JWT_SECRET and the ADMIN_/USER_ account details for seeding
node seed.js
node server.js
```

API runs at `http://localhost:5000`.

### 2. Angular Frontend

```bash
cd zz0-angular
npm install
npx ng serve --port 4200
```

Open `http://localhost:4200`.

## Accounts

Account credentials are not stored in this repository. `seed.js` creates the admin and normal user from the values you set in your own `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD` and `USER_EMAIL` / `USER_PASSWORD`), so set those before running it.

## Postman

Import `zz0-api/zz0-localhost-5000.postman_collection.json` into Postman. Every request points directly to `http://localhost:5000` and the collection saves returned tokens/ids automatically. Before running it, fill in the collection variables with your own seeded accounts (`userEmail`, `userPassword`, `adminEmail`, `adminPassword`, plus `newUserEmail` / `newUserPassword` / `newPassword` for the auth flow).

## Notes

- There is no real mail server, so signup confirmation OTP codes and password reset tokens are returned in the API response and shown in the demo UI.
- `.env`, `node_modules`, `dist` and `.angular` are ignored by git and should not be committed.
