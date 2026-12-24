# Zz0 Café — Angular Frontend (`zz0-angular`)

Angular 22 frontend for Zz0 Café, connected to `zz0-api` at `http://localhost:5000`.

## Run
1. Install packages: `npm install`
2. Start dev server: `npx ng serve --port 4200` (or `npm start`)
3. Open `http://localhost:4200/`

## Build
```bash
npm run build
```
Build output is saved in `dist/zz0-angular/browser`.

## Deployment (Cloudflare Pages)
- Root Directory: `zz0-angular`
- Build command: `npm run build`
- Build output directory: `dist/zz0-angular/browser`
- Node version: `22` (see `.nvmrc`)
- Set the deployed API URL in `src/environments/environment.prod.ts` (production builds swap it in for `environment.ts`; `ng serve` keeps using `http://localhost:5000`).
- `public/_redirects` contains `/* /index.html 200` for client-side routing.

## Structure
- `src/app/pages` — route pages grouped by area (`auth`, `admin`, `menu`, `cart`, `checkout`, `reservations`, `reviews`, `summary`, `user`, `home`, `about`, `error`)
- `src/app/components` — shared UI (`navbar`, `footer`, `cart-drawer`, `product-panel`, `theme-toggle`…)
  - `components/menu` — menu filtering, sorting, searching and pagination
  - `components/admin/menu` — admin add/edit/delete modals and the shared menu form
- `src/app/services` — API-backed state services (auth, menu, cart, orders, reservations, reviews)
- `src/app/guards`, `interceptor`, `models`, `utils`, `directives`, `pipes`, `layouts` — routing guards, auth interceptor, types and helpers

> There is no mail server, so the backend returns confirmation codes and password-reset tokens in its response. The demo screens display them so signup and password reset can be completed without email.

## Main Pages
- **Public:** Home, Menu (category chips + product panel), Reservations, Reviews (MongoDB-backed), About, Summary
- **Auth:** Login, Sign up, Confirm email, Forgot password, Reset password
- **Authenticated User:** Cart, Checkout (creates order via API), Profile (orders & bookings)
- **Admin:** Dashboard (menu/bookings/orders overview, all bookings list, order status updates), Manage Menu
