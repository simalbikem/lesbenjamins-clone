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

The store UI is in Turkish and prices are in Turkish lira (sample prices). Code, comments and
commit messages are in English.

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

## Firebase setup

1. Create a project in the [Firebase console](https://console.firebase.google.com).
2. Authentication: enable the **Email/Password** provider.
3. Firestore: create a database, then publish the rules from `firestore.rules`
   (and the indexes from `firestore.indexes.json`, or click the link Firestore shows on the first query).
4. Project settings > Your apps > Web app: copy the config values into `.env`.
5. Test user: register on `/account/register` (for example `test@lbclone.dev` / `password1`),
   then place an order to create a sample order.

Firestore collections: `users` (with `addresses` subcollection), `carts`, `favorites`, `orders`, `reviews`.

### Local emulators (no cloud project needed)

Needs Java 11 or newer.

```bash
npm run emulators                      # Auth on :9099, Firestore on :8080, uses firestore.rules
# in .env: NUXT_PUBLIC_FIREBASE_EMULATOR=true and any non-empty API key / project id demo-lb-clone
```

## Tests

```bash
npm run emulators   # terminal 1
npm run api         # terminal 2
npm run dev         # terminal 3 (with emulator settings in .env)
npm run test:e2e    # register -> cart -> checkout -> order -> review -> logout -> login
```

The end to end test uses `playwright-core` with a local Chrome (`CHROME_PATH` to override the path)
and saves a screenshot of every step to `tests/screenshots/`.

## Requirement checklist

| Requirement | Minimum | This project |
|-------------|---------|--------------|
| Pages (`pages/`) | 15 | 26 route files + `error.vue` |
| Layouts | 4 | 4 (default, auth, checkout, account) |
| Atoms / molecules / organisms | 15 / 12 / 8 | 18 / 23 / 27 |
| Pinia stores | 5 | 9 (auth, cart, favorites, catalog, ui, reviews, addresses, orders, checkout) |
| Composables | 6 | 6 (useApi, useToast, useDebounce, useProductListing, useFirebase, useFormValidation) |
| Route middleware | 3 | 4 (auth, guest, cart-not-empty, checkout-step) |
| Dynamic / nested routes | 4 | 5 dynamic + nested checkout |
| Express endpoints | 12 | 18 (2 with filter, sort and paging) |
| Firestore collections | 4 | 5 + addresses subcollection |
| Render modes | SSR 6, SSG 4, CSR 2 | SSR 7, SSG 4 (7 URLs), CSR 15 |
| TypeScript types | 12 | 30+ in `types/` |
| Validated forms | 4 | 8 (login, register, reset, address, payment, profile, contact, review) |
| Sample data | 100 products, 10 categories, 8 brands | 120 / 13 / 8 |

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
| 18 | GET | `/images/:kind/:name` | Product, category and banner stock photos (`.jpg`), brand logo placeholders (`.svg`) |

## Render modes

| Mode | Routes | Why |
|------|--------|-----|
| SSR  | `/`, `/collections/[slug]`, `/products/[slug]`, `/search`, `/collabs/[slug]`, `/sale`, 404 | SEO and fast first paint, content changes often |
| SSG  | `/pages/about`, `/pages/contact`, `/pages/faq`, `/policies/[slug]` (4 URLs) | Rarely changing, HTML generated at build time |
| CSR  | `/cart`, `/checkout` + 4 steps, `/account/login`, `/account/register`, `/account/reset-password`, `/account`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/wishlist`, `/account/reviews` | User specific and behind login, no SEO needed |

User specific bits on SSR pages (cart count, wishlist hearts, reviews) are rendered only on the
client (`<ClientOnly>` or `onMounted`) so the server HTML always matches the first client render.

## Pages

| # | Route | Render | Layout |
|---|-------|--------|--------|
| 1 | `/` | SSR | default |
| 2 | `/collections/[slug]` | SSR | default |
| 3 | `/products/[slug]` | SSR | default |
| 4 | `/search` | SSR | default |
| 5 | `/collabs/[slug]` | SSR | default |
| 6 | `/sale` | SSR | default |
| 7 | `/cart` | CSR | default |
| 8 | `/checkout` (parent) | CSR | checkout |
| 9 | `/checkout/address` | CSR | checkout |
| 10 | `/checkout/shipping` | CSR | checkout |
| 11 | `/checkout/payment` | CSR | checkout |
| 12 | `/checkout/success` | CSR | checkout |
| 13 | `/account/login` | CSR | auth |
| 14 | `/account/register` | CSR | auth |
| 15 | `/account/reset-password` | CSR | auth |
| 16 | `/account` (profile) | CSR | account |
| 17 | `/account/orders` | CSR | account |
| 18 | `/account/orders/[id]` | CSR | account |
| 19 | `/account/addresses` | CSR | account |
| 20 | `/account/wishlist` | CSR | account |
| 21 | `/account/reviews` | CSR | account |
| 22 | `/pages/about` | SSG | default |
| 23 | `/pages/contact` | SSG | default |
| 24 | `/pages/faq` | SSG | default |
| 25 | `/policies/[slug]` | SSG | default |
| 26 | 404 (any unknown path) | SSR | default |
| 27 | General error | n/a | default |

Files, middleware, modals and drawers are listed in [docs/page-inventory.md](docs/page-inventory.md).

## Known gaps

- Product, category and banner images are free Unsplash stock photos stored in `server-api/photos` (photographers listed in `server-api/photos/README.md`). They are not the target site's photos, so a product photo does not always match the product name or color. Brand logos are SVG initials.
- Payment, shipping and stock are simulated. Stock is not reduced after an order.
- The country / currency selector in the footer is display only.
- Product `rating` and `reviewCount` come from the sample data and are not recalculated from Firestore reviews.
- Google sign in (optional in the brief) is not implemented.
- Demo video and the short report are produced by the student.
