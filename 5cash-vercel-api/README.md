
# 5Cash Backend (Vercel Serverless API)

This folder is ready to deploy to Vercel. Endpoints:
- `GET /api/health` → returns `{ ok: true }`
- `GET /api/products` → sample products
- `POST /api/checkout` → creates Stripe Checkout Session
- `POST /api/webhook` → Stripe webhook (verifies signature)

## Env Vars (set in Vercel → Settings → Environment Variables)
- MONGODB_URI
- STRIPE_SECRET_KEY
- STRIPE_PUBLIC_KEY
- STRIPE_WEBHOOK_SECRET
- FRONTEND_URL (e.g. https://your-frontend.netlify.app)

A local `.env` is included for testing, but Vercel ignores local `.env` uploads.
