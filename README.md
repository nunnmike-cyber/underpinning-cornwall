# Underpinning Cornwall

Lead-generation website for underpinning and subsidence repair enquiries across Cornwall.

Canonical domain: https://underpinningcornwall.co.uk

## Local development

```bash
npm install
npm run dev
```

The quote form posts to `POST /api/leads`. When `DATABASE_URL` is set, enquiries are stored in Postgres. Otherwise the app uses local PGlite: `.pglite/` when the project directory is writable, or `/tmp/underpinning-cornwall-pglite` on a read-only host such as Vercel. `/tmp` storage is only a fallback and is not durable across serverless instances. Set `DATABASE_URL` on Vercel for persistent leads. `LEAD_WEBHOOK_URL` still forwards a copy of each stored enquiry when configured.

## Optional environment variables

- `NEXT_PUBLIC_PHONE_NUMBER` — if set, click-to-call links appear. If unset, phone UI is hidden.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional GA4 measurement ID. Defaults to `G-LJ6R1R0NYC`.
- `LEAD_WEBHOOK_URL` — optional HTTPS webhook that receives a copy of each stored enquiry.

Do not invent a phone number, street address, company number or customer reviews.

## Scripts

- `npm run build` — production build and database migrations when `DATABASE_URL` is present
- `npm start` — serve the production build
- `npm run lint` — ESLint
