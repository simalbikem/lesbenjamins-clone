import { Router } from 'express'
import type { Request, Response } from 'express'
import type { SearchSuggestion } from '../../../types/catalog.js'
import { db } from '../data.js'
import { HttpError } from '../lib/errors.js'
import { filterProducts, matchesListing, paginate, parseProductQuery, sortProducts } from '../lib/query.js'
import { send } from '../lib/respond.js'

export const searchRouter = Router()

/** GET /api/search?q=...  paginated search results (same filters as /products) */
searchRouter.get('/', (req, res) => {
  const query = parseProductQuery(req)
  if (!query.q) throw new HttpError(400, 'Query parameter "q" is required')
  const results = sortProducts(filterProducts(db.products, query), query.sort)
  const { data, meta } = paginate(results, query.page, query.pageSize)
  send(req, res, data, meta)
})

/** GET /api/search/suggestions?q=...  live suggestions for the search overlay */
searchRouter.get('/suggestions', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLocaleLowerCase('tr-TR') : ''
  if (q.length < 2) {
    send(req, res, [] as SearchSuggestion[])
    return
  }
  const categories: SearchSuggestion[] = db.categories
    .filter((c) => c.name.toLocaleLowerCase('tr-TR').includes(q))
    .slice(0, 3)
    .map((c) => ({ type: 'category', label: c.name, link: `/collections/${c.slug}` }))
  const products: SearchSuggestion[] = db.products
    .filter((p) => p.name.toLocaleLowerCase('tr-TR').includes(q))
    .slice(0, 5)
    .map((p) => ({ type: 'product', label: p.name, link: `/products/${p.slug}` }))
  const queryItem: SearchSuggestion = { type: 'query', label: `Search for "${q}"`, link: `/search?q=${encodeURIComponent(q)}` }
  send(req, res, [...categories, ...products, queryItem])
})

/** GET /api/filters?collection=slug  available facets for a listing */
export function filtersHandler(req: Request, res: Response): void {
  const slug = typeof req.query.collection === 'string' ? req.query.collection : 'all'
  const products = db.products.filter((p) => matchesListing(p, slug))
  const sizes = new Set<string>()
  const colors = new Set<string>()
  for (const p of products) {
    for (const v of p.variants) {
      sizes.add(v.size)
      colors.add(v.color)
    }
  }
  const prices = products.map((p) => p.price)
  send(req, res, {
    sizes: [...sizes],
    colors: [...colors].sort(),
    genders: [...new Set(products.map((p) => p.gender))],
    price: { min: prices.length ? Math.min(...prices) : 0, max: prices.length ? Math.max(...prices) : 0 },
  })
}
