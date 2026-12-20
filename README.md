# LB Clone

Educational front-end clone of the [Les Benjamins](https://lesbenjamins.com) e-commerce site,
built for the Web Programming course term project. Not published and not for commercial use.
No logos, product photos or texts from the original site are used.

## Target site and why

Les Benjamins is an Istanbul based streetwear brand with a rich catalog (seasons, collabs,
drops, classics, accessories), mega menus, a search overlay, account area and a full checkout.
That gives more than the required 15 pages and a good set of modals and drawers.

## Stack

Nuxt 3 · Vue 3 (`<script setup lang="ts">`) · TypeScript strict · Pinia · SSR / SSG / CSR via
`routeRules` · Express 5 API on local JSON · Firebase Auth + Firestore · Atomic Design

## Getting started

```bash
npm install
cp .env.example .env      # fill in your own Firebase values
npm run api               # Express API on http://localhost:3001
npm run dev               # Nuxt on http://localhost:3000
```

Production checks (keep `npm run api` running, because SSR and prerendering read from it):

```bash
npm run build      # SSR build with the routeRules below
npm run generate   # full static export, crawls every linked page
npx vue-tsc --noEmit
```

Without Firebase values in `.env` the store still works (catalog, cart, wishlist in
localStorage). Account, order and review features show a "Firebase is not configured" message.

## Folder structure

```
components/atoms | molecules | organisms   Atomic Design components
layouts/                                   templates: default, auth, checkout, account
pages/                                     routes
stores/                                    Pinia stores
composables/  middleware/  types/  utils/
plugins/                                   firebase.client.ts
server-api/                                Express app (src/) and JSON data (data/)
docs/                                      page inventory and reports
AGENTS.md  AI-LOG.md
```

## Catalog API (Express)

Base URL: `http://localhost:3001/api`. All responses use `{ data, meta? }`, errors use
`{ error: { status, message } }`. Sample data is generated with `npm run api:seed`.

| # | Method | Endpoint | Notes |
|---|--------|----------|-------|
| 1 | GET | `/health` | Health check |
| 2 | GET | `/products` | Filter: `category`, `collection`, `brand`, `gender`, `size`, `color`, `minPrice`, `maxPrice`, `onSale`, `q`. Sort: `featured`, `newest`, `price-asc`, `price-desc`, `rating`. Paging: `page`, `pageSize` |
| 3 | GET | `/products/:slug` | Product detail |
| 4 | GET | `/products/:slug/related` | Similar products |
| 5 | GET | `/categories` | All categories |
| 6 | GET | `/categories/:slug` | One category |
| 7 | GET | `/brands` | Lines and collabs |
| 8 | GET | `/brands/:slug` | One brand |
| 9 | GET | `/collections` | Seasons and drops, `?type=season` |
| 10 | GET | `/collections/:slug` | Listing header for any listing slug |
| 11 | GET | `/campaigns` | Campaigns |
| 12 | GET | `/campaigns/:slug` | One campaign |
| 13 | GET | `/banners` | `?placement=hero|promo|strip` |
| 14 | GET | `/search` | Same filters, sort and paging as `/products`, `q` required |
| 15 | GET | `/search/suggestions` | Live suggestions, `?q=` |
| 16 | GET | `/filters` | Facets (sizes, colors, genders, price range) for `?collection=` |
| 17 | GET | `/menu` | Header navigation |
| 18 | GET | `/images/:kind/:name.svg` | Placeholder images (no photos from the target site) |

## Render modes

| Mode | Routes | Why |
|------|--------|-----|
| SSR  | `/`, `/collections/**`, `/products/**`, `/search`, `/collabs/**`, `/sale` | SEO and fast first paint, content changes often |
| SSG  | `/pages/about`, `/pages/contact`, `/pages/faq`, `/policies/*` (4) | Rarely changing, HTML generated at build time |
| CSR  | `/cart`, `/checkout/**`, `/account/**` | User specific and behind login, no SEO needed |

## Pages

See [docs/page-inventory.md](docs/page-inventory.md) for the full list of pages, modals and drawers.

## Known gaps

Work in progress. This section is filled in before delivery.
