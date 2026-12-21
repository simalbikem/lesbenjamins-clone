/** Parsing, filtering, sorting and paging helpers for product lists. */
import type { Request } from 'express'
import type { Product } from '../../../types/catalog.js'
import type { PaginationMeta, ProductQuery, ProductSort } from '../../../types/api.js'
import { db } from '../data.js'
import { HttpError } from './errors.js'

const SORTS: readonly ProductSort[] = ['featured', 'newest', 'price-asc', 'price-desc', 'rating']

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined
}

function num(value: unknown, name: string): number | undefined {
  const raw = str(value)
  if (raw === undefined) return undefined
  const parsed = Number(raw)
  if (!Number.isFinite(parsed) || parsed < 0) throw new HttpError(400, `Invalid number for "${name}"`)
  return parsed
}

export function parseProductQuery(req: Request): Required<Pick<ProductQuery, 'page' | 'pageSize' | 'sort'>> & ProductQuery {
  const sortRaw = str(req.query.sort) ?? 'featured'
  if (!SORTS.includes(sortRaw as ProductSort)) {
    throw new HttpError(400, `Invalid sort. Use one of: ${SORTS.join(', ')}`)
  }
  const page = Math.max(1, Math.floor(num(req.query.page, 'page') ?? 1))
  const pageSize = Math.min(48, Math.max(1, Math.floor(num(req.query.pageSize, 'pageSize') ?? 24)))
  return {
    page,
    pageSize,
    sort: sortRaw as ProductSort,
    category: str(req.query.category),
    brand: str(req.query.brand),
    collection: str(req.query.collection),
    gender: str(req.query.gender),
    size: str(req.query.size),
    color: str(req.query.color),
    minPrice: num(req.query.minPrice, 'minPrice'),
    maxPrice: num(req.query.maxPrice, 'maxPrice'),
    q: str(req.query.q),
    onSale: str(req.query.onSale) === 'true' ? true : undefined,
  }
}

/** Matches one listing slug (category, collection, brand, gender or special list). */
export function matchesListing(product: Product, slug: string): boolean {
  if (slug === 'all') return true
  if (slug === 'new-arrivals') return product.isNew
  if (slug === 'sale') return product.compareAtPrice !== null
  if (slug === 'men' || slug === 'women' || slug === 'kids') {
    return product.gender === slug || (slug !== 'kids' && product.gender === 'unisex')
  }
  const category = db.categories.find((c) => c.slug === slug)
  if (category) return product.categoryIds.includes(category.id)
  const collection = db.collections.find((c) => c.slug === slug)
  if (collection) return product.collectionIds.includes(collection.id)
  const brand = db.brands.find((b) => b.slug === slug)
  if (brand) return product.brandId === brand.id
  return false
}

/** Values may be comma separated, e.g. size=S,M */
function listOf(value: string | undefined): string[] {
  return value ? value.split(',').map((v) => v.trim().toLocaleLowerCase('tr-TR')).filter(Boolean) : []
}

export function filterProducts(products: Product[], query: ProductQuery): Product[] {
  const sizes = listOf(query.size)
  const colors = listOf(query.color)
  const genders = listOf(query.gender)
  const words = listOf(query.q?.replace(/\s+/g, ','))
  return products.filter((p) => {
    if (query.category && !matchesListing(p, query.category)) return false
    if (query.collection && !matchesListing(p, query.collection)) return false
    if (query.brand && !matchesListing(p, query.brand)) return false
    if (genders.length && !genders.includes(p.gender)) return false
    if (sizes.length && !p.variants.some((v) => sizes.includes(v.size.toLocaleLowerCase('tr-TR')))) return false
    if (colors.length && !p.variants.some((v) => colors.includes(v.color.toLocaleLowerCase('tr-TR')))) return false
    if (query.minPrice !== undefined && p.price < query.minPrice) return false
    if (query.maxPrice !== undefined && p.price > query.maxPrice) return false
    if (query.onSale && p.compareAtPrice === null) return false
    if (words.length) {
      const haystack = `${p.name} ${p.description} ${p.tags.join(' ')}`.toLocaleLowerCase('tr-TR')
      if (!words.every((w) => haystack.includes(w))) return false
    }
    return true
  })
}

export function sortProducts(products: Product[], sort: ProductSort): Product[] {
  const copy = [...products]
  switch (sort) {
    case 'newest': return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    case 'price-asc': return copy.sort((a, b) => a.price - b.price)
    case 'price-desc': return copy.sort((a, b) => b.price - a.price)
    case 'rating': return copy.sort((a, b) => b.rating - a.rating)
    case 'featured': return copy
  }
}

export function paginate<T>(items: T[], page: number, pageSize: number): { data: T[]; meta: PaginationMeta } {
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const start = (page - 1) * pageSize
  return { data: items.slice(start, start + pageSize), meta: { page, pageSize, total, totalPages } }
}
