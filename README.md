# Aura Headless Store & Visual Page Builder

A dual-mode headless e-commerce platform built with **React 19**, **strict TypeScript**, **Tailwind CSS v4**, **React Router v7**, and **Vitest**. Designed around a strongly typed JSON schema similar to Shopify Online Store 2.0.

## Key Features

### 1. Customer Storefront (`/store`, `/collections`, `/product/:productId`, `/cart`, `/checkout`)
- **Schema-Driven Rendering:** Dynamically renders sections from `localStorage` (`aura_published_schema_v3`) with an isolated `ErrorBoundary` per section.
- **512-SKU Hardware Catalog:** Deterministic studio audio hardware catalog in **INR (₹)** with category-matched imagery.
- **Instant Deferred Search & URL-Synced Filters:** Powered by `useDeferredValue`, `useMemo`, and `useSearchParams` (`?q=...&category=...&sort=...&inStock=true`).
- **Live REST API Catalog (`/live-api`):** Real `fetch()` integration with `https://dummyjson.com/products`, `AbortController` cleanup, loading skeletons, error handling, and seamless handoff to `/product/:productId`.
- **Optimistic Cart Drawer & Cart Page:** Built with `useOptimistic` + `useTransition` and a simulated `450ms` async stock verification that automatically rolls back quantities `> 5` per SKU with an inline error alert.
- **3-Step INR Checkout (`/checkout`):** Address validation, UPI/Card/NetBanking selection, 18% GST calculation, free shipping progress over ₹4,999, and printable `AURA-XXXXXX` invoice receipts.

### 2. Merchant Visual Page Builder (`/builder`)
- **Protected Route:** Redirects unauthenticated users to `/auth?redirect=/builder` and returns them after login.
- **3-Pane Split Editor (Desktop) / 3-Tab Editor (Mobile):** Page Outline, interactive live Canvas (`Desktop` & `390px` Mobile preview), and dynamic Section Inspector.
- **Per-Section Responsive Controls:** Dedicated **Desktop | Mobile** inspector tabs (`paddingY`, `textAlign`, `hideOnMobile`, `stackVertical`, `columns`, `fontSize`).
- **Undo/Redo State Machine:** `useReducer` history stack (`past`, `present`, `future`) with `Ctrl+Z` / `Ctrl+Shift+Z` keyboard shortcuts.
- **Section Actions:** Add from 9 modular section types, reorder (`↑` / `↓`), toggle visibility, **Duplicate**, and Delete.
- **JSON Schema Modal:** Inspect and 1-click copy the live formatted `StorefrontSchema`.

### 3. Authentication & Resilience
- **Email Login / Signup + OAuth Demo (`/auth`):** Session persistence in `localStorage` with simulated Google & GitHub OAuth 2.0 flows.
- **Code Splitting & Fault Isolation:** `React.lazy` + `Suspense` route-level chunks, shimmer skeletons, class-based `ErrorBoundary`, and a dedicated `404` Not Found page.

## Getting Started

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Run strict TypeScript check (`tsc -b`) and build for production
- `npm test` — Run Vitest unit test suite
- `npm run preview` — Preview the production build locally

## Deployment
Includes `vercel.json` SPA rewrites so direct refreshes on `/builder`, `/collections`, `/live-api`, or `/checkout` resolve properly in production.
