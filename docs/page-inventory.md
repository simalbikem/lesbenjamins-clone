# Page and Window Inventory

Target site: Les Benjamins (lesbenjamins.com), a Shopify based streetwear store from Istanbul.
Routes mirror the target site's URL style (`/collections`, `/products`, `/pages`, `/policies`)
so the side by side comparison in the demo video is easy to follow.

Branding, product photos and texts are **not** copied. The clone uses the name "LB Clone",
placeholder or AI generated images and generated sample data.

## Pages (`pages/`)

| #  | Route                          | File                                   | Group        | Render | Layout   | Middleware        |
|----|--------------------------------|----------------------------------------|--------------|--------|----------|-------------------|
| 1  | `/`                            | `index.vue`                            | Shopping     | SSR    | default  |                   |
| 2  | `/collections/[slug]`          | `collections/[slug].vue`               | Shopping     | SSR    | default  |                   |
| 3  | `/products/[slug]`             | `products/[slug].vue`                  | Shopping     | SSR    | default  |                   |
| 4  | `/search`                      | `search.vue`                           | Shopping     | SSR    | default  |                   |
| 5  | `/collabs/[slug]`              | `collabs/[slug].vue`                   | Shopping     | SSR    | default  |                   |
| 6  | `/sale`                        | `sale.vue`                             | Shopping     | SSR    | default  |                   |
| 7  | `/cart`                        | `cart.vue`                             | Purchase     | CSR    | default  |                   |
| 8  | `/checkout` (parent)           | `checkout.vue`                         | Purchase     | CSR    | checkout | auth, cart-not-empty |
| 9  | `/checkout/address`            | `checkout/address.vue`                 | Purchase     | CSR    | checkout | (parent)          |
| 10 | `/checkout/shipping`           | `checkout/shipping.vue`                | Purchase     | CSR    | checkout | (parent)          |
| 11 | `/checkout/payment`            | `checkout/payment.vue`                 | Purchase     | CSR    | checkout | (parent)          |
| 12 | `/checkout/success`            | `checkout/success.vue`                 | Purchase     | CSR    | checkout | auth              |
| 13 | `/account/login`               | `account/login.vue`                    | Identity     | CSR    | auth     | guest             |
| 14 | `/account/register`            | `account/register.vue`                 | Identity     | CSR    | auth     | guest             |
| 15 | `/account/reset-password`      | `account/reset-password.vue`           | Identity     | CSR    | auth     | guest             |
| 16 | `/account` (parent)            | `account.vue`                          | Account      | CSR    | account  | auth              |
| 17 | `/account` (profile)           | `account/index.vue`                    | Account      | CSR    | account  | (parent)          |
| 18 | `/account/orders`              | `account/orders/index.vue`             | Account      | CSR    | account  | (parent)          |
| 19 | `/account/orders/[id]`         | `account/orders/[id].vue`              | Account      | CSR    | account  | (parent)          |
| 20 | `/account/addresses`           | `account/addresses.vue`                | Account      | CSR    | account  | (parent)          |
| 21 | `/account/wishlist`            | `account/wishlist.vue`                 | Account      | CSR    | account  | (parent)          |
| 22 | `/account/reviews`             | `account/reviews.vue`                  | Account      | CSR    | account  | (parent)          |
| 23 | `/pages/about`                 | `pages/about.vue`                      | Information  | SSG    | default  |                   |
| 24 | `/pages/contact`               | `pages/contact.vue`                    | Information  | SSG    | default  |                   |
| 25 | `/pages/faq`                   | `pages/faq.vue`                        | Information  | SSG    | default  |                   |
| 26 | `/policies/[slug]`             | `policies/[slug].vue` (privacy, refund, terms, shipping) | Information | SSG | default | |
| 27 | 404 (any unknown path)         | `[...slug].vue` + `error.vue`          | System       | SSR    | default  |                   |
| 28 | General error                  | `error.vue`                            | System       | n/a    | default  |                   |

Totals: 27 route files (minimum 15). Render: 8 SSR, 4+ SSG routes (7 prerendered URLs), 15 CSR.

Dynamic and nested routes (minimum 4): `collections/[slug]`, `products/[slug]`, `collabs/[slug]`,
`policies/[slug]`, `account/orders/[id]`, nested `checkout/*` and `account/*`.

Note: the target site has no FAQ page. The PDF requires one, so it is added in the target's style.

## Modals, drawers and overlays

| Window                  | Type           | Trigger                              | Store          |
|-------------------------|----------------|--------------------------------------|----------------|
| Mini cart               | Drawer (right) | Cart icon, add to cart               | ui, cart       |
| Mobile menu             | Drawer (left)  | Hamburger icon (< 1024px)            | ui             |
| Mega menu               | Dropdown       | Hover on Collections / Classics      | ui             |
| Search overlay          | Overlay        | Search icon, live suggestions        | ui, catalog    |
| Filter panel (mobile)   | Drawer         | "Filter" button on listing pages     | ui             |
| Address add / edit      | Modal          | Checkout address step, account       | ui, auth       |
| Login modal             | Modal          | Wishlist or review without login     | ui, auth       |
| Quick product preview   | Modal          | "Quick view" on product card         | ui, catalog    |
| Country / currency      | Dropdown       | Footer and header selector           | ui             |
| Toast notifications     | Toast          | Cart, wishlist, form results         | ui             |

## Main navigation (from the target site)

- Collections: Seasons, Collabs, Drops, Essentials
- Classics: Men, Women, Kids
- Halo, Core
- Accessories: Bags, Caps, Eyewear, Towels, Slides
- Footer: About, Contact, Return and refund, Terms, Shipping, Privacy, newsletter, social links
