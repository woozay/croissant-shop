This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Environment Variables

Copy `.env.local.example` to `.env.local` (or create it) and fill in the values below.

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string, e.g. `postgresql://user:password@localhost:5432/dbname` |
| `AUTH_SECRET` | Yes | Random secret used to sign auth tokens. Generate with: `openssl rand -base64 32` |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key — get from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys) (use `sk_test_...` for development) |
| `STRIPE_PUBLISHABLE_KEY` | Yes | Stripe publishable key — same page as above (use `pk_test_...` for development) |
| `STRIPE_WEBHOOK_SECRET` | Yes | Stripe webhook signing secret (`whsec_...`) — get from the Stripe webhooks page |
| `RESEND_API_KEY` | Yes | Resend API key for sending emails — get from [resend.com/api-keys](https://resend.com/api-keys) |
| `RESEND_FROM_EMAIL` | Yes | Verified sender email address in your Resend account. Use `onboarding@resend.dev` for testing |
| `ADMIN_NOTIFICATION_EMAIL` | No | If set, receives a copy of every order confirmation email |
| `NEXT_PUBLIC_BASE_URL` | Yes | Base URL of the app, e.g. `http://localhost:3001` in development |

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
