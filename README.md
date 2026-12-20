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

Production checks:

```bash
npm run build
npm run generate
npx vue-tsc --noEmit
```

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
