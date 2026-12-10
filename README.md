# DRIVEVAULT

Premium vehicle rental platform for India. The app runs in demo mode with local sample inventory and browser-backed reservations when Supabase credentials are absent.

## Setup

1. Install Node.js 20+ and run `npm install`.
2. Copy `.env.example` to `.env.local` and add Supabase credentials when you are ready to connect the backend. The current customer and admin screens remain in local demo mode; the Supabase helper and migration provide the integration boundary but do not yet replace demo data.
3. Run `npm run dev` and open http://localhost:3000.

The demo login accepts any valid email and password and remains local to the browser. It is not production authentication. Admin screens are demo-only until Supabase Auth, server-side role checks, and RLS are configured. Never expose `SUPABASE_SERVICE_ROLE_KEY` in browser code.

## Backend and payments

Database schema and RLS starter policies are in `supabase/migrations`. Review and apply them in a Supabase project, then configure redirect URLs and auth providers. Production booking creation must run through a trusted server action or RPC that checks vehicle/date conflicts transactionally. The client demo checks conflicts locally only.

Razorpay is not connected. Payment initiation and verification must be implemented in server routes, with signature verification using `RAZORPAY_KEY_SECRET`; update payment/booking status only after gateway verification. No payment is simulated or marked successful.

## Deployment

Build with `npm run build`; deploy to Vercel using the existing project identity after connecting the repository and configuring environment variables. This workspace did not contain a prior Vercel configuration or project metadata.
