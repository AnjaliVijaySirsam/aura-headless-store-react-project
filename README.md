# Aura Headless Store & Visual Page Builder

A production-ready, headless e-commerce storefront and Shopify-inspired visual page builder built with **React 19**, **TypeScript (strict mode)**, **Vite**, **Tailwind CSS v4**, and **React Router DOM v7**.

> **Live Demo:** _Add your Vercel URL here after deployment (e.g., `https://aura-headless-store.vercel.app`)_  
> **Repository:** [github.com/AnjaliVijaySirsam/aura-headless-store-react-project](https://github.com/AnjaliVijaySirsam/aura-headless-store-react-project)

---

## Key Highlights

- **Dual-Mode Architecture:** Seamlessly switch between the **Customer Storefront** (`/store`, `/collections`, `/product/:id`, `/cart`, `/checkout`) and the **Visual Page Builder** (`/builder`) driven by a single typed JSON schema persisted to `localStorage`.
- **Shopify-Style Multi-Template Manager:** Create, rename, duplicate, switch, and delete up to **10 independent templates per page type** (`Home`, `Collection`, and `Product`), each with its own isolated section layout, typography, colors, spacing, and mobile overrides.
- **5-Tab Section Inspector:** Customize every section with granular controls for **Content**, **Typography** (font family, size, text transform/case, alignment), **Color & Spacing**, **Mobile (390px) Overrides**, and **Global Theme Settings**.
- **Live REST API Catalog Integration:** Dynamically fetches products from the DummyJSON REST API (`ProductsContext`), automatically categorizes items into live collections with counts and thumbnails, converts pricing to **INR (₹)**, and falls back gracefully if the network is unavailable.
- **Optimistic UI & Resilient State:** Implements `useReducer` undo/redo history in the builder, `useOptimistic` cart updates with automatic rollback, `useDeferredValue` instant search, and protected routes with a Google OAuth demo login flow.
- **Automated Testing:** Includes **Vitest** unit tests for builder state/template invariants and a **Playwright E2E test suite** (6 passing tests in Chromium) covering storefront filtering, template switching, cart rollback, authentication, mobile preview, and checkout.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript (Strict), Vite 6 |
| **Styling** | Tailwind CSS v4, Lucide React |
| **Routing** | React Router DOM v7 (with Vercel SPA rewrites) |
| **State & Data** | React Context, `useReducer` (Undo/Redo), `useOptimistic`, `useDeferredValue`, REST API (DummyJSON) |
| **Testing** | Vitest, Testing Library (jsdom), Playwright (Chromium E2E) |
| **Deployment** | GitHub, Vercel |

---

## Core Features

### 1. Customer Storefront
- **Home (`/store`):** Renders the active published Home template with Hero banner, Trust Bar, Bestseller Carousel, Image with Text, Lifestyle Lookbook Carousel, Product Grid, Customer Reviews, and Newsletter Banner.
- **Collections (`/collections`):** Live API-derived collection cards with product counts, instant URL-synced search/filtering/sorting, and a template switcher (**Grid | List | Editorial**).
- **Product Detail (`/product/:id`):** Dedicated product view with specifications, INR pricing, stock status, and optimistic add-to-cart controls.
- **Cart & Checkout (`/cart`, `/checkout`):** Quantity management with rollback guardrails and a 3-step checkout flow with GST invoice receipt summary.

### 2. Visual Page Builder (`/builder`)
- **Protected Route:** Redirects unauthenticated users to `/auth` (includes demo Google OAuth sign-in).
- **Page Type & Template Bar:** Switch between `Home`, `Collection`, and `Product` pages and manage up to `10` templates per type.
- **Section Management:** Add, reorder (up/down), duplicate, toggle visibility, and remove sections with full **Ctrl+Z / Ctrl+Shift+Z** undo/redo support.
- **Live Desktop & 390px Mobile Preview:** Dedicated mobile preview mode that enforces mobile column counts, vertical stacking, padding, and alignment independently of the host browser width.
- **JSON Schema Inspector:** View the live underlying `StorefrontSchema` JSON at any time.

---

## Project Structure

```text
aura-headless-store/
├── src/
│   ├── __tests__/              # Vitest unit tests (builderReducer.test.ts)
│   ├── components/
│   │   ├── builder/            # SectionInspector, JsonSchemaModal
│   │   ├── common/             # SiteHeader, SiteFooter, ProtectedRoute, ErrorBoundary
│   │   ├── sections/           # SectionRenderer (shared by Storefront & Builder)
│   │   └── storefront/         # ProductCatalog, ProductCard, BestsellerCarousel, CartDrawer
│   ├── context/                # AuthContext, BuilderContext, CartContext, ProductsContext
│   ├── data/                   # Fallback mock product generator & INR formatter
│   ├── pages/                  # Storefront, Collections, ProductDetail, Cart, Checkout, Auth, Builder, NotFound
│   ├── types/                  # Strict TypeScript interfaces for Store & Schema
│   ├── App.tsx
│   └── main.tsx
├── tests/e2e/                  # Playwright E2E test suite (aura.spec.ts)
├── playwright.config.ts
├── vercel.json
├── vite.config.ts
└── package.json
