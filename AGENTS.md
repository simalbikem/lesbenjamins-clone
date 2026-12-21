# AGENTS.md

Rules for AI coding agents (Claude Code, Cursor, Copilot, Codex) working in this repository.
Read this file fully before changing code.

## Project

Educational front-end clone of the Les Benjamins e-commerce site for a Web Programming
course. Not published, not commercial. See `docs/page-inventory.md` for every page and window.

## Stack (mandatory, do not replace)

- Nuxt 3 (file based routing, layouts, auto imports, `routeRules`)
- Vue 3 Composition API, always `<script setup lang="ts">`
- TypeScript `strict: true`
- Pinia for global state
- Express 5 API in `server-api/` serving local JSON from `server-api/data/` (no json-server)
- Firebase Authentication + Cloud Firestore for user data, client plugin only (`*.client.ts`)

## Language and currency

- The UI is Turkish (`<html lang="tr">`) and prices are in Turkish lira (`TRY`, formatted with `tr-TR`).
- Code, comments, commit messages and docs stay in English.
- URL slugs use English words or transliterated Turkish (no `ç ğ ı ö ş ü`).

## Atomic Design rules

| Layer     | Folder                    | May import                       | Must not                          |
|-----------|---------------------------|----------------------------------|-----------------------------------|
| Atom      | `components/atoms/`       | only Vue and Nuxt built-ins (`NuxtLink`) | use stores, composables with data, API calls, other components |
| Molecule  | `components/molecules/`   | atoms                            | access stores or API; use props and emits only |
| Organism  | `components/organisms/`   | atoms, molecules, composables, stores | import pages or layouts     |
| Template  | `layouts/`                | organisms (header, footer)       | fetch data                        |
| Page      | `pages/`                  | everything                       | contain large UI blocks that belong in organisms |

Dependencies only point upwards: an atom never imports a molecule, a molecule never imports an organism.

## Naming

- Atoms are prefixed `App` (`AppButton.vue`, `AppIcon.vue`).
- Molecules and organisms use PascalCase nouns (`SearchBar.vue`, `SiteHeader.vue`).
- Composables: `useXxx.ts` in `composables/`, return an object of refs and functions.
- Stores: `stores/<name>.ts`, `defineStore('<name>', () => { ... })` setup syntax.
- Middleware: kebab-case (`auth.ts`, `guest.ts`, `cart-not-empty.ts`).
- Types: in `types/`, PascalCase interfaces, re-exported from `types/index.ts`.
- CSS: scoped styles, BEM class names, design tokens from `assets/css/main.css`.

## TypeScript

- No explicit `any`. Use `unknown` and narrow it.
- Type every prop with `defineProps<{...}>()` and every emit with `defineEmits<{...}>()`.
- Type API calls: `useFetch<ApiResponse<Product[]>>(...)`.
- Shared types live in `types/`, never inline duplicate interfaces.

## Rendering

- Render modes are set only in `nuxt.config.ts` `routeRules`. Update the README table when changing one.
- Public pages call `useSeoMeta` with title, description and Open Graph fields.
- Every data fetching page has loading (skeleton), error and empty states.
- No hydration mismatches: no `Date.now()`, `Math.random()` or `window` access during SSR render.

## Do not

- Do not copy the target site's logo, product photos or texts. Use generated data, SVG placeholders and free-license stock photos (Unsplash, listed in `server-api/photos/manifest.json`).
- Do not send requests to the target site's APIs (no scraping).
- Do not put API keys or Firebase config in code or prompts. Read them from `runtimeConfig` / `.env`.
- Do not use the Options API, `any`, `json-server`, or UI component libraries.
- Do not commit code that has not been run. Run `npm run build` and `npx vue-tsc --noEmit` first.
- Do not make huge commits. Keep commits small with English Conventional Commit messages
  (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`, `test:`).

## After each change

1. Add an entry to `AI-LOG.md` for meaningful agent work.
2. Keep `README.md` page list and render table in sync.
