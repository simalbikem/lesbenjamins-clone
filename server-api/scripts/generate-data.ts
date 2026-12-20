/**
 * Generates the sample catalog JSON files in server-api/data/.
 * Deterministic (seeded PRNG) so the data is the same on every run.
 * All names and texts are invented. Run with: npm run api:seed
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner, Brand, Campaign, Category, Collection, Gender, Product, ProductVariant,
} from '../../types/catalog.js'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')

// Mulberry32 seeded random generator
let seed = 20261220
function rand(): number {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
function pick<T>(items: readonly T[]): T {
  const item = items[Math.floor(rand() * items.length)]
  if (item === undefined) throw new Error('pick() on empty list')
  return item
}
function pickMany<T>(items: readonly T[], count: number): T[] {
  const copy = [...items]
  const result: T[] = []
  while (result.length < count && copy.length > 0) {
    const index = Math.floor(rand() * copy.length)
    result.push(...copy.splice(index, 1))
  }
  return result
}
function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}
function img(kind: string, name: string, alt: string) {
  // Brand logos are SVG initials; products, categories and banners are stock photos.
  const ext = kind === 'brand' ? 'svg' : 'jpg'
  return { url: `/images/${kind}/${name}.${ext}`, alt }
}

// Categories: product types, accessories are children of "accessories"
const categoryDefs: Array<[string, string | null]> = [
  ['T-Shirts', null], ['Hoodies & Sweatshirts', null], ['Jackets', null], ['Shirts', null],
  ['Pants', null], ['Shorts', null], ['Knitwear', null], ['Accessories', null],
  ['Bags', 'accessories'], ['Caps', 'accessories'], ['Eyewear', 'accessories'],
  ['Towels', 'accessories'], ['Slides', 'accessories'],
]
const categories: Category[] = categoryDefs.map(([name, parent], i) => {
  const slug = slugify(name)
  return {
    id: `cat-${String(i + 1).padStart(2, '0')}`,
    slug,
    name,
    parentId: parent ? `cat-08` : null,
    image: img('category', slug, name),
  }
})

const brandDefs = [
  ['LB Mainline', 'The core seasonal line with bold prints and oversized fits.'],
  ['Halo', 'Premium pieces with clean silhouettes and soft fabrics.'],
  ['Core', 'Everyday staples built to last.'],
  ['Essentials', 'Minimal basics in neutral colors.'],
  ['LB x Orbit Motors', 'A fictional motorsport collaboration.'],
  ['LB x Pixel Arcade', 'A fictional gaming collaboration with retro graphics.'],
  ['LB x Atlas Surf', 'A fictional surf collaboration for summer.'],
  ['LB Kids', 'Mini versions of the bestsellers.'],
] as const
const brands: Brand[] = brandDefs.map(([name, description], i) => {
  const slug = slugify(name)
  return {
    id: `brand-${i + 1}`,
    slug,
    name,
    description,
    logo: img('brand', `${slug}-logo`, `${name} logo`),
    banner: img('banner', `${slug}-banner`, `${name} banner`),
  }
})

const collectionDefs: Array<[string, Collection['type'], string]> = [
  ['Anatolian Dream', 'season', 'Patterns inspired by old kilims and desert roads.'],
  ['Bosphorus Nights', 'season', 'Dark tones and city lights.'],
  ['Silk Route', 'season', 'A journey across continents in prints.'],
  ['Far East Express', 'season', 'Travel themed graphics and utility pieces.'],
  ['Resort', 'drop', 'Light fabrics for warm days.'],
  ['Court Club', 'drop', 'Sport inspired pieces with a retro feel.'],
  ['Flying Rug', 'drop', 'Playful graphics and bright colors.'],
  ['Essentials', 'essentials', 'Wardrobe basics, always available.'],
]
const collections: Collection[] = collectionDefs.map(([name, type, description], i) => {
  const slug = slugify(name)
  return {
    id: `col-${i + 1}`,
    slug: type === 'essentials' ? 'essentials-line' : slug,
    name,
    type,
    description,
    banner: img('banner', `${slug}-collection`, `${name} collection`),
  }
})

const colors = ['Black', 'White', 'Ecru', 'Navy', 'Olive', 'Burgundy', 'Sand', 'Grey'] as const
const apparelSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const
const kidsSizes = ['4Y', '6Y', '8Y', '10Y', '12Y'] as const
const slideSizes = ['38', '39', '40', '41', '42', '43', '44'] as const
const adjectives = ['Oversized', 'Classic', 'Boxy', 'Relaxed', 'Graphic', 'Embroidered', 'Washed', 'Logo', 'Printed', 'Heavyweight']
const motifs = ['Nomad', 'Caravan', 'Mosaic', 'Crescent', 'Bazaar', 'Tulip', 'Compass', 'Oasis', 'Horizon', 'Lantern', 'Meridian', 'Dune']
const nouns: Record<string, string[]> = {
  't-shirts': ['T-Shirt', 'Tee'],
  'hoodies-sweatshirts': ['Hoodie', 'Sweatshirt', 'Zip Hoodie'],
  jackets: ['Bomber Jacket', 'Varsity Jacket', 'Track Jacket', 'Puffer'],
  shirts: ['Shirt', 'Overshirt', 'Bowling Shirt'],
  pants: ['Sweatpants', 'Cargo Pants', 'Track Pants'],
  shorts: ['Shorts', 'Swim Shorts'],
  knitwear: ['Knit Sweater', 'Cardigan'],
  bags: ['Tote Bag', 'Crossbody Bag', 'Backpack'],
  caps: ['Cap', 'Bucket Hat', 'Beanie'],
  eyewear: ['Sunglasses'],
  towels: ['Beach Towel'],
  slides: ['Slides'],
}
const priceRange: Record<string, [number, number]> = {
  't-shirts': [70, 140], 'hoodies-sweatshirts': [160, 290], jackets: [290, 650], shirts: [150, 260],
  pants: [150, 280], shorts: [90, 170], knitwear: [210, 360], bags: [80, 260], caps: [55, 95],
  eyewear: [140, 230], towels: [60, 90], slides: [70, 110],
}
const leafCategories = categories.filter((c) => c.slug !== 'accessories')
const accessorySlugs = new Set(['bags', 'caps', 'eyewear', 'towels', 'slides'])

const products: Product[] = []
for (let i = 0; i < 120; i++) {
  const category = leafCategories[i % leafCategories.length]
  if (!category) continue
  const isKids = i % 10 === 9 && !accessorySlugs.has(category.slug)
  const brand = isKids ? brands[7] : pick(brands.slice(0, 7))
  if (!brand) continue
  const gender: Gender = isKids ? 'kids' : accessorySlugs.has(category.slug) ? 'unisex' : pick(['men', 'women', 'unisex'] as const)
  const name = `${pick(adjectives)} ${pick(motifs)} ${pick(nouns[category.slug] ?? ['Item'])}`
  const id = `p${String(i + 1).padStart(3, '0')}`
  const slug = `${slugify(name)}-${id}`
  const [min, max] = priceRange[category.slug] ?? [50, 100]
  const price = Math.round((min + rand() * (max - min)) / 5) * 5
  const onSale = rand() < 0.25
  const compareAtPrice = onSale ? Math.round((price * (1.2 + rand() * 0.3)) / 5) * 5 : null
  const productColors = pickMany(colors, 1 + Math.floor(rand() * 3))
  const sizes: readonly string[] = isKids ? kidsSizes
    : category.slug === 'slides' ? slideSizes
    : accessorySlugs.has(category.slug) ? ['One Size']
    : apparelSizes
  const variants: ProductVariant[] = []
  for (const color of productColors) {
    for (const size of sizes) {
      variants.push({
        id: `${id}-${slugify(color)}-${slugify(size)}`,
        size,
        color,
        stock: rand() < 0.15 ? 0 : 1 + Math.floor(rand() * 20),
      })
    }
  }
  const categoryIds = [category.id]
  if (category.parentId) categoryIds.push(category.parentId)
  const collection = pick(collections)
  const daysAgo = Math.floor(rand() * 240)
  const createdAt = new Date(Date.UTC(2026, 11, 15) - daysAgo * 86400000).toISOString()
  products.push({
    id,
    slug,
    name,
    description: `${name} from the ${collection.name} collection. Made from soft, durable fabric with ${pick(['a relaxed', 'a regular', 'an oversized'])} fit. Sample product for an educational clone.`,
    price,
    compareAtPrice,
    currency: 'EUR',
    categoryIds,
    brandId: brand.id,
    brandName: brand.name,
    collectionIds: [collection.id],
    gender,
    tags: [category.slug, gender, ...productColors.map((c) => c.toLowerCase())],
    images: [1, 2, 3, 4].map((n) => img('product', `${id}-${n}`, `${name} view ${n}`)),
    variants,
    rating: Math.round((3.5 + rand() * 1.5) * 10) / 10,
    reviewCount: Math.floor(rand() * 80),
    isNew: daysAgo < 30,
    createdAt,
  })
}

const campaigns: Campaign[] = [
  { id: 'camp-1', slug: 'winter-sale', title: 'Winter Sale', subtitle: 'Up to 40% off selected styles', discountPercent: 40, startsAt: '2026-12-01T00:00:00.000Z', endsAt: '2027-01-31T23:59:59.000Z', banner: img('banner', 'winter-sale', 'Winter sale') },
  { id: 'camp-2', slug: 'free-shipping', title: 'Free Shipping', subtitle: 'On all orders over €100', discountPercent: 0, startsAt: '2026-01-01T00:00:00.000Z', endsAt: '2027-12-31T23:59:59.000Z', banner: img('banner', 'free-shipping', 'Free shipping') },
  { id: 'camp-3', slug: 'new-year-drop', title: 'New Year Drop', subtitle: 'Limited pieces for the new year', discountPercent: 15, startsAt: '2026-12-20T00:00:00.000Z', endsAt: '2027-01-10T23:59:59.000Z', banner: img('banner', 'new-year-drop', 'New year drop') },
]

const banners: Banner[] = [
  { id: 'ban-1', title: 'Anatolian Dream', subtitle: 'The new season is here', ctaLabel: 'Shop now', ctaLink: '/collections/anatolian-dream', image: img('banner', 'hero-1', 'New season hero'), placement: 'hero' },
  { id: 'ban-2', title: 'LB x Pixel Arcade', subtitle: 'A playful collaboration', ctaLabel: 'Discover', ctaLink: '/collabs/lb-x-pixel-arcade', image: img('banner', 'hero-2', 'Collaboration hero'), placement: 'hero' },
  { id: 'ban-3', title: 'Winter Sale', subtitle: 'Up to 40% off', ctaLabel: 'Shop sale', ctaLink: '/sale', image: img('banner', 'hero-3', 'Sale hero'), placement: 'hero' },
  { id: 'ban-4', title: 'Men', subtitle: 'Classics', ctaLabel: 'Shop men', ctaLink: '/collections/men', image: img('banner', 'promo-men', 'Men'), placement: 'promo' },
  { id: 'ban-5', title: 'Women', subtitle: 'Classics', ctaLabel: 'Shop women', ctaLink: '/collections/women', image: img('banner', 'promo-women', 'Women'), placement: 'promo' },
  { id: 'ban-6', title: 'Kids', subtitle: 'Classics', ctaLabel: 'Shop kids', ctaLink: '/collections/kids', image: img('banner', 'promo-kids', 'Kids'), placement: 'promo' },
  { id: 'ban-7', title: 'Free delivery on all orders over €100', subtitle: '', ctaLabel: '', ctaLink: '/policies/shipping-policy', image: img('banner', 'strip', 'Announcement'), placement: 'strip' },
]

mkdirSync(outDir, { recursive: true })
const files: Record<string, unknown> = { categories, brands, collections, products, campaigns, banners }
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(outDir, `${name}.json`), `${JSON.stringify(data, null, 2)}\n`)
}
console.log(`Wrote ${products.length} products, ${categories.length} categories, ${brands.length} brands, ${collections.length} collections to ${outDir}`)
