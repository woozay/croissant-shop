# La Boulangerie

An online ordering app for an artisan croissant bakery. Customers can browse the menu, add items to a basket, and check out via Stripe. Admins can manage products, view orders, and track revenue from a password-protected dashboard.

The project was created to show the power of AI. I only spent 1hr propmting the AI/

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** PostgreSQL via Drizzle ORM
- **Auth:** NextAuth v5 (admin credential login)
- **Payments:** Stripe Checkout + webhooks
- **Email:** Resend (order confirmations)
- **UI:** Tailwind CSS v4, shadcn/ui, Jotai (cart state)

## Features

- **Menu** — browse available products with pricing
- **Basket** — add/remove items, persisted in client state
- **Checkout** — Stripe-hosted checkout with order confirmation email
- **Admin dashboard** (`/admin`) — stats overview, product management, order management with status updates, customer list
- **Webhook handler** — marks orders as paid when Stripe confirms payment

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example below into `.env.local` and fill in each value (see [Environment Variables](#environment-variables) for details).

### 3. Set up the database

```bash
npm run db:push   # push schema to your Postgres instance
npm run db:seed   # seed initial products
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Scripts

| Command             | Description                             |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start dev server on port 3001           |
| `npm run build`     | Production build                        |
| `npm run start`     | Start production server                 |
| `npm run lint`      | Run ESLint                              |
| `npm run db:push`   | Push Drizzle schema to database         |
| `npm run db:studio` | Open Drizzle Studio (DB GUI)            |
| `npm run db:seed`   | Seed the database with initial products |

## Environment Variables

Create a `.env.local` file at the project root with the following variables:

| Variable                   | Required | Description                                                                                                                    |
| -------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `DATABASE_URL`             | Yes      | PostgreSQL connection string, e.g. `postgresql://user:password@localhost:5432/dbname`                                          |
| `AUTH_SECRET`              | Yes      | Random secret used to sign auth tokens. Generate with: `openssl rand -base64 32`                                               |
| `STRIPE_SECRET_KEY`        | Yes      | Stripe secret key — get from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys) (use `sk_test_...` for development) |
| `STRIPE_PUBLISHABLE_KEY`   | Yes      | Stripe publishable key — same page as above (use `pk_test_...` for development)                                                |
| `STRIPE_WEBHOOK_SECRET`    | Yes      | Stripe webhook signing secret (`whsec_...`) — get from the Stripe webhooks page                                                |
| `RESEND_API_KEY`           | Yes      | Resend API key for sending emails — get from [resend.com/api-keys](https://resend.com/api-keys)                                |
| `RESEND_FROM_EMAIL`        | Yes      | Verified sender email in your Resend account. Use `onboarding@resend.dev` for testing                                          |
| `ADMIN_NOTIFICATION_EMAIL` | No       | If set, receives a copy of every order confirmation email                                                                      |
| `NEXT_PUBLIC_BASE_URL`     | Yes      | Base URL of the app, e.g. `http://localhost:3001` in development                                                               |

## Project Structure

```
src/
├── app/
│   ├── admin/          # Admin dashboard (login + protected routes)
│   ├── api/            # Route handlers (auth, checkout, Stripe webhooks, admin APIs)
│   ├── basket/         # Basket page
│   ├── checkout/       # Checkout page
│   ├── menu/           # Menu browsing page
│   └── order-confirmation/
├── components/         # Shared UI components
├── db/                 # Drizzle schema, client, and seed script
├── lib/                # Email helpers, utilities
└── store/              # Jotai cart store
```

## Database Schema

- **products** — name, description, price (GBP), image URL, availability
- **orders** — customer details, total, status (`pending` → `paid` → `fulfilled` / `cancelled`), Stripe session ID
- **order_items** — line items linking orders to products with price snapshot
- **admin_users** — bcrypt-hashed credentials for admin login
