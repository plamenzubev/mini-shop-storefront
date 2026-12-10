# Mini Shop Storefront

A demo e-commerce storefront built to showcase a modern frontend stack:
product catalog, search/filtering, product detail, cart and a checkout flow
with validation.

**Live demo:** https://mini-shop-storefront.vercel.app/

## Why this project

Built as a portfolio piece alongside [Mini CRM Dashboard](https://github.com/plamenzubev/mini-crm-dashboard)
to show a different stack — a client-side SPA (Vite + React Router) instead
of a Next.js app — covering the kind of UI work involved in online stores:
product listing/filtering, a persisted cart, and a multi-step checkout with
form validation.

## Tech stack

- **Vite + React 19** + **TypeScript**
- **React Router** for client-side routing
- **Tailwind CSS v4**
- **Zustand** (persisted) for cart state
- **React Hook Form + Zod** for checkout form state and validation
- Custom lightweight **i18n** (Bulgarian / English)
- **Vitest + Testing Library** for unit/component tests, **Playwright** for e2e

## Features

- Product catalog with search and category filtering
- Product detail page with a quantity selector and an "added to cart" status message
- Cart page: quantity editing, removing items, running total
- Checkout form (name, email, address, card number) with validation errors, localized in Bulgarian/English
- Order confirmation page with a generated order id, after which the cart is cleared
- Bulgarian/English language toggle (UI chrome and product catalog text)

## Data layer

There's no backend — the product catalog is static (`src/lib/products.ts`)
and the cart is a Zustand store persisted to `localStorage`. Checkout is a
demo form: submitting it doesn't call any payment provider, it just generates
a mock order id and clears the cart. Product photos (`public/products/`) are
free-license stock photos from [Pexels](https://www.pexels.com) (no attribution required).

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run test      # Vitest unit/component tests
npm run test:e2e  # Playwright e2e tests (auto-starts the dev server)
npm run build
```

## Deployment

Deployed on [Vercel](https://vercel.com)'s free tier — connect the GitHub repo
and it deploys on every push, no configuration needed beyond the defaults.
