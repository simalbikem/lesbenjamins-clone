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
const turkishLetters: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }
function slugify(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşü]/g, (letter) => turkishLetters[letter] ?? letter)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
/** Sample prices are picked in euros and shown in Turkish lira (fixed sample rate). */
const TRY_PER_EUR = 50
function img(kind: string, name: string, alt: string) {
  // Brand logos are SVG initials; products, categories and banners are stock photos.
  const ext = kind === 'brand' ? 'svg' : 'jpg'
  return { url: `/images/${kind}/${name}.${ext}`, alt }
}

// Categories: product types, accessories are children of "accessories".
// Slugs stay English so URLs and photo pools do not change; names are Turkish.
const categoryDefs: Array<[string, string, string | null]> = [
  ['t-shirts', 'Tişörtler', null], ['hoodies-sweatshirts', 'Sweatshirt ve Kapüşonlular', null],
  ['jackets', 'Ceketler', null], ['shirts', 'Gömlekler', null], ['pants', 'Pantolonlar', null],
  ['shorts', 'Şortlar', null], ['knitwear', 'Triko', null], ['accessories', 'Aksesuarlar', null],
  ['bags', 'Çantalar', 'accessories'], ['caps', 'Şapkalar', 'accessories'], ['eyewear', 'Gözlükler', 'accessories'],
  ['towels', 'Havlular', 'accessories'], ['slides', 'Terlikler', 'accessories'],
]
const categories: Category[] = categoryDefs.map(([slug, name, parent], i) => {
  return {
    id: `cat-${String(i + 1).padStart(2, '0')}`,
    slug,
    name,
    parentId: parent ? `cat-08` : null,
    image: img('category', slug, name),
  }
})

const brandDefs = [
  ['LB Mainline', 'Cesur baskılar ve oversize kalıplarla sezonun ana koleksiyonu.'],
  ['Halo', 'Sade siluetler ve yumuşak kumaşlarla premium parçalar.'],
  ['Core', 'Uzun ömürlü, her gün giyilecek temel parçalar.'],
  ['Essentials', 'Nötr renklerde minimal basic parçalar.'],
  ['LB x Orbit Motors', 'Hayali bir motor sporları iş birliği.'],
  ['LB x Pixel Arcade', 'Retro grafiklerle hayali bir oyun iş birliği.'],
  ['LB x Atlas Surf', 'Yaz için hayali bir sörf iş birliği.'],
  ['LB Kids', 'En çok satanların çocuk versiyonları.'],
] as const
const brands: Brand[] = brandDefs.map(([name, description], i) => {
  const slug = slugify(name)
  return {
    id: `brand-${i + 1}`,
    slug,
    name,
    description,
    logo: img('brand', `${slug}-logo`, `${name} logosu`),
    banner: img('banner', `${slug}-banner`, `${name} afişi`),
  }
})

// Slugs stay English so links and banner photos do not change; names are Turkish.
const collectionDefs: Array<[string, string, Collection['type'], string]> = [
  ['anatolian-dream', 'Anadolu Rüyası', 'season', 'Eski kilimlerden ve çöl yollarından ilham alan desenler.'],
  ['bosphorus-nights', 'Boğaz Geceleri', 'season', 'Koyu tonlar ve şehir ışıkları.'],
  ['silk-route', 'İpek Yolu', 'season', 'Baskılarla kıtalar arası bir yolculuk.'],
  ['far-east-express', 'Uzak Doğu Ekspresi', 'season', 'Seyahat temalı grafikler ve kullanışlı parçalar.'],
  ['resort', 'Resort', 'drop', 'Sıcak günler için hafif kumaşlar.'],
  ['court-club', 'Court Club', 'drop', 'Retro havalı, spordan ilham alan parçalar.'],
  ['flying-rug', 'Uçan Halı', 'drop', 'Eğlenceli grafikler ve canlı renkler.'],
  ['essentials', 'Temel Parçalar', 'essentials', 'Her zaman bulunan gardırop temelleri.'],
]
const collections: Collection[] = collectionDefs.map(([slug, name, type, description], i) => {
  return {
    id: `col-${i + 1}`,
    slug: type === 'essentials' ? 'essentials-line' : slug,
    name,
    type,
    description,
    banner: img('banner', `${slug}-collection`, `${name} koleksiyonu`),
  }
})

const colors = ['Siyah', 'Beyaz', 'Ekru', 'Lacivert', 'Haki', 'Bordo', 'Kum', 'Gri'] as const
const apparelSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const
const kidsSizes = ['4 Yaş', '6 Yaş', '8 Yaş', '10 Yaş', '12 Yaş'] as const
const slideSizes = ['38', '39', '40', '41', '42', '43', '44'] as const
// The list lengths must stay the same: the seeded picks then give the same products.
// Names avoid English words with an "i": the Turkish uppercase rule would show it as "İ".
const adjectives = ['Bol Kesim', 'Klasik', 'Kutu Kesim', 'Rahat', 'Grafik', 'Nakışlı', 'Yıkamalı', 'Logolu', 'Baskılı', 'Kalın']
const motifs = ['Göçebe', 'Kervan', 'Mozaik', 'Hilal', 'Çarşı', 'Lale', 'Pusula', 'Vaha', 'Ufuk', 'Fener', 'Meridyen', 'Kumul']
const nouns: Record<string, string[]> = {
  't-shirts': ['Tişört', 'Temel Tişört'],
  'hoodies-sweatshirts': ['Kapüşonlu Sweatshirt', 'Sweatshirt', 'Fermuarlı Kapüşonlu'],
  jackets: ['Bomber Ceket', 'Kolej Ceket', 'Eşofman Ceketi', 'Şişme Mont'],
  shirts: ['Gömlek', 'Gömlek Ceket', 'Kısa Kollu Gömlek'],
  pants: ['Eşofman Altı', 'Kargo Pantolon', 'Spor Pantolon'],
  shorts: ['Şort', 'Deniz Şortu'],
  knitwear: ['Triko Kazak', 'Hırka'],
  bags: ['Bez Çanta', 'Çapraz Çanta', 'Sırt Çantası'],
  caps: ['Şapka', 'Balıkçı Şapka', 'Bere'],
  eyewear: ['Güneş Gözlüğü'],
  towels: ['Plaj Havlusu'],
  slides: ['Terlik'],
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
  const name = `${pick(adjectives)} ${pick(motifs)} ${pick(nouns[category.slug] ?? ['Ürün'])}`
  const id = `p${String(i + 1).padStart(3, '0')}`
  const slug = `${slugify(name)}-${id}`
  const [min, max] = priceRange[category.slug] ?? [50, 100]
  const priceEur = Math.round((min + rand() * (max - min)) / 5) * 5
  const onSale = rand() < 0.25
  const compareAtEur = onSale ? Math.round((priceEur * (1.2 + rand() * 0.3)) / 5) * 5 : null
  const price = priceEur * TRY_PER_EUR
  const compareAtPrice = compareAtEur === null ? null : compareAtEur * TRY_PER_EUR
  const productColors = pickMany(colors, 1 + Math.floor(rand() * 3))
  const sizes: readonly string[] = isKids ? kidsSizes
    : category.slug === 'slides' ? slideSizes
    : accessorySlugs.has(category.slug) ? ['Tek Beden']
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
    description: `${collection.name} koleksiyonundan ${name}. Yumuşak ve dayanıklı kumaştan, ${pick(['rahat', 'normal', 'oversize'])} kalıp. Eğitim amaçlı klon için örnek ürün.`,
    price,
    compareAtPrice,
    currency: 'TRY',
    categoryIds,
    brandId: brand.id,
    brandName: brand.name,
    collectionIds: [collection.id],
    gender,
    tags: [category.slug, gender, ...productColors.map((c) => c.toLocaleLowerCase('tr-TR'))],
    images: [1, 2, 3, 4].map((n) => img('product', `${id}-${n}`, `${name} görsel ${n}`)),
    variants,
    rating: Math.round((3.5 + rand() * 1.5) * 10) / 10,
    reviewCount: Math.floor(rand() * 80),
    isNew: daysAgo < 30,
    createdAt,
  })
}

const campaigns: Campaign[] = [
  { id: 'camp-1', slug: 'winter-sale', title: 'Kış İndirimi', subtitle: 'Seçili ürünlerde %40\'a varan indirim', discountPercent: 40, startsAt: '2026-12-01T00:00:00.000Z', endsAt: '2027-01-31T23:59:59.000Z', banner: img('banner', 'winter-sale', 'Kış indirimi') },
  { id: 'camp-2', slug: 'free-shipping', title: 'Ücretsiz Kargo', subtitle: '5.000 TL üzeri tüm siparişlerde', discountPercent: 0, startsAt: '2026-01-01T00:00:00.000Z', endsAt: '2027-12-31T23:59:59.000Z', banner: img('banner', 'free-shipping', 'Ücretsiz kargo') },
  { id: 'camp-3', slug: 'new-year-drop', title: 'Yılbaşı Drop', subtitle: 'Yeni yıl için sınırlı sayıda parça', discountPercent: 15, startsAt: '2026-12-20T00:00:00.000Z', endsAt: '2027-01-10T23:59:59.000Z', banner: img('banner', 'new-year-drop', 'Yılbaşı drop') },
]

const banners: Banner[] = [
  { id: 'ban-1', title: 'Anadolu Rüyası', subtitle: 'Yeni sezon geldi', ctaLabel: 'Alışverişe başla', ctaLink: '/collections/anatolian-dream', image: img('banner', 'hero-1', 'Yeni sezon'), placement: 'hero' },
  { id: 'ban-2', title: 'LB x Pixel Arcade', subtitle: 'Eğlenceli bir iş birliği', ctaLabel: 'Keşfet', ctaLink: '/collabs/lb-x-pixel-arcade', image: img('banner', 'hero-2', 'İş birliği'), placement: 'hero' },
  { id: 'ban-3', title: 'Kış İndirimi', subtitle: '%40\'a varan indirim', ctaLabel: 'İndirimi keşfet', ctaLink: '/sale', image: img('banner', 'hero-3', 'İndirim'), placement: 'hero' },
  { id: 'ban-4', title: 'Erkek', subtitle: 'Klasikler', ctaLabel: 'Erkek ürünleri', ctaLink: '/collections/men', image: img('banner', 'promo-men', 'Erkek'), placement: 'promo' },
  { id: 'ban-5', title: 'Kadın', subtitle: 'Klasikler', ctaLabel: 'Kadın ürünleri', ctaLink: '/collections/women', image: img('banner', 'promo-women', 'Kadın'), placement: 'promo' },
  { id: 'ban-6', title: 'Çocuk', subtitle: 'Klasikler', ctaLabel: 'Çocuk ürünleri', ctaLink: '/collections/kids', image: img('banner', 'promo-kids', 'Çocuk'), placement: 'promo' },
  { id: 'ban-7', title: '5.000 TL üzeri tüm siparişlerde ücretsiz kargo', subtitle: '', ctaLabel: '', ctaLink: '/policies/shipping-policy', image: img('banner', 'strip', 'Duyuru'), placement: 'strip' },
]

mkdirSync(outDir, { recursive: true })
const files: Record<string, unknown> = { categories, brands, collections, products, campaigns, banners }
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(outDir, `${name}.json`), `${JSON.stringify(data, null, 2)}\n`)
}
console.log(`Wrote ${products.length} products, ${categories.length} categories, ${brands.length} brands, ${collections.length} collections to ${outDir}`)
