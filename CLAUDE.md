@AGENTS.md

# La Boulangerie — Project Context

This is a Next.js 16 (App Router) croissant shop ordering app called **La Boulangerie**. Customers browse a menu, add items to a basket, and check out via Stripe. Admins manage products and orders through a password-protected dashboard at `/admin`.

## Setup

Copy `.env.example` to `.env.local` and fill in the values before running anything.

## Dev server

Runs on **port 3001** (not the default 3000):

```bash
npm run dev
```

## Database

PostgreSQL with Drizzle ORM. Key commands:

```bash
npm run db:push    # push schema changes
npm run db:seed    # seed initial products
npm run db:studio  # open Drizzle Studio GUI
```

## Auth

NextAuth v5 with credential login. **Admin-only** — there are no public user accounts. Admin users are stored in the `admin_users` table with bcrypt-hashed passwords. Login page is at `/admin/login`.

## Payments

Stripe Checkout. The webhook at `/api/webhooks/stripe` listens for `checkout.session.completed` and marks the order as `paid`. To test webhooks locally, use the Stripe CLI:

```bash
stripe listen --forward-to localhost:3001/api/webhooks/stripe
```

## Order statuses

`pending` → `paid` → `fulfilled` / `cancelled`
