/** Categories, brands (collabs and lines), collections, campaigns and banners. */
import { Router } from 'express'
import type { Banner } from '../../../types/catalog.js'
import { db } from '../data.js'
import { HttpError, notFound } from '../lib/errors.js'
import { send } from '../lib/respond.js'

export const catalogRouter = Router()

catalogRouter.get('/categories', (req, res) => {
  send(req, res, db.categories)
})

catalogRouter.get('/categories/:slug', (req, res) => {
  const category = db.categories.find((c) => c.slug === req.params.slug)
  if (!category) throw notFound('Category')
  send(req, res, category)
})

catalogRouter.get('/brands', (req, res) => {
  send(req, res, db.brands)
})

catalogRouter.get('/brands/:slug', (req, res) => {
  const brand = db.brands.find((b) => b.slug === req.params.slug)
  if (!brand) throw notFound('Brand')
  send(req, res, brand)
})

catalogRouter.get('/collections', (req, res) => {
  const type = typeof req.query.type === 'string' ? req.query.type : undefined
  send(req, res, type ? db.collections.filter((c) => c.type === type) : db.collections)
})

/**
 * GET /api/collections/:slug  header info for any listing slug.
 * Resolves special lists, genders, categories, collections and brands
 * so the listing page can show a title and banner.
 */
catalogRouter.get('/collections/:slug', (req, res) => {
  const slug = req.params.slug
  const special: Record<string, { name: string; description: string }> = {
    all: { name: 'Tüm ürünler', description: 'Kataloğun tamamı.' },
    'new-arrivals': { name: 'Yeni gelenler', description: 'En yeni parçalar.' },
    sale: { name: 'İndirim', description: 'Seçili ürünlerde indirimli fiyatlar.' },
    men: { name: 'Erkek', description: 'Erkekler için klasikler.' },
    women: { name: 'Kadın', description: 'Kadınlar için klasikler.' },
    kids: { name: 'Çocuk', description: 'Çocuklar için klasikler.' },
  }
  const specialEntry = special[slug]
  if (specialEntry) {
    send(req, res, { slug, kind: 'list', ...specialEntry, banner: null })
    return
  }
  const category = db.categories.find((c) => c.slug === slug)
  if (category) {
    send(req, res, { slug, kind: 'category', name: category.name, description: '', banner: category.image })
    return
  }
  const collection = db.collections.find((c) => c.slug === slug)
  if (collection) {
    send(req, res, { slug, kind: 'collection', name: collection.name, description: collection.description, banner: collection.banner })
    return
  }
  throw notFound('Collection')
})

catalogRouter.get('/campaigns', (req, res) => {
  send(req, res, db.campaigns)
})

catalogRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = db.campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) throw notFound('Campaign')
  send(req, res, campaign)
})

/** GET /api/banners?placement=hero|promo|strip */
catalogRouter.get('/banners', (req, res) => {
  const placement = req.query.placement
  const allowed: ReadonlyArray<Banner['placement']> = ['hero', 'promo', 'strip']
  if (placement !== undefined && !allowed.includes(placement as Banner['placement'])) {
    throw new HttpError(400, 'Invalid placement. Use hero, promo or strip')
  }
  send(req, res, placement ? db.banners.filter((b) => b.placement === placement) : db.banners)
})
