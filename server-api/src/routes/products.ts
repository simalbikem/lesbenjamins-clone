import { Router } from 'express'
import { db } from '../data.js'
import { notFound } from '../lib/errors.js'
import { filterProducts, paginate, parseProductQuery, sortProducts } from '../lib/query.js'
import { send } from '../lib/respond.js'

export const productsRouter = Router()

/** GET /api/products  filter, sort and paginate the catalog */
productsRouter.get('/', (req, res) => {
  const query = parseProductQuery(req)
  const filtered = sortProducts(filterProducts(db.products, query), query.sort)
  const { data, meta } = paginate(filtered, query.page, query.pageSize)
  send(req, res, data, meta)
})

/** GET /api/products/:slug  single product */
productsRouter.get('/:slug', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug || p.id === req.params.slug)
  if (!product) throw notFound('Product')
  send(req, res, product)
})

/** GET /api/products/:slug/related  products from the same category */
productsRouter.get('/:slug/related', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug || p.id === req.params.slug)
  if (!product) throw notFound('Product')
  const mainCategory = product.categoryIds[0]
  const related = db.products
    .filter((p) => p.id !== product.id && mainCategory !== undefined && p.categoryIds.includes(mainCategory))
    .slice(0, 8)
  send(req, res, related)
})
