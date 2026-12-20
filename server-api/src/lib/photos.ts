/**
 * Stock photo service. Product, category and banner images are free
 * Unsplash photos stored in server-api/photos (see manifest.json for the
 * photographers and license). No photo comes from the target site.
 *
 * Image URLs keep a stable shape (/images/product/p001-2.jpg); this module
 * maps each name to a photo from the matching pool, so the same URL always
 * returns the same photo.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Request, Response } from 'express'
import { db } from '../data.js'
import { placeholderImage } from './images.js'

const photoDir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'photos')

interface PhotoManifest {
  license: string
  /** Pool name -> list of [unsplash photo id, photographer]. */
  pools: Record<string, Array<[string, string]>>
}

const manifest = JSON.parse(readFileSync(join(photoDir, 'manifest.json'), 'utf8')) as PhotoManifest

/** Hand-picked banner photos (0-based) for the home page; others are picked by hash. */
const BANNER_PICKS: Record<string, number> = {
  'hero-1': 4, 'hero-2': 0, 'hero-3': 5, 'promo-men': 0, 'promo-women': 5, 'promo-kids': 6,
}

/** Parent categories without their own photos borrow a child's pool. */
const POOL_ALIASES: Record<string, string> = { accessories: 'bags' }

function hash(text: string): number {
  let h = 0
  for (const char of text) h = (h * 31 + char.charCodeAt(0)) >>> 0
  return h
}

function poolFor(slug: string): string | null {
  const pool = POOL_ALIASES[slug] ?? slug
  return manifest.pools[pool] ? pool : null
}

function photoPath(pool: string, index: number): string {
  const size = manifest.pools[pool]?.length ?? 1
  return join(photoDir, pool, `${(index % size) + 1}.jpg`)
}

/** p001-2 -> a photo from the product's most specific category pool, shifted by view number. */
function productPhoto(name: string): string | null {
  const match = /^(p\d+)-(\d+)$/.exec(name)
  if (!match) return null
  const [, id, view] = match
  const product = db.products.find((p) => p.id === id)
  if (!product) return null
  const categoryId = product.categoryIds[0]
  const category = db.categories.find((c) => c.id === categoryId)
  const pool = category ? poolFor(category.slug) : null
  if (!pool) return null
  // Neighbours in a category get different first photos: use the product's rank in it.
  const rank = db.products.filter((p) => p.categoryIds[0] === categoryId).indexOf(product)
  return photoPath(pool, rank + Number(view) - 1)
}

function resolvePhoto(kind: string, name: string): string | null {
  if (kind === 'product') return productPhoto(name)
  if (kind === 'category') {
    const pool = poolFor(name)
    return pool ? photoPath(pool, 0) : null
  }
  if (kind === 'banner') {
    // Collections sit side by side in a strip, so each one gets its own photo.
    const collection = db.collections.findIndex((c) => `${c.slug}-collection` === name)
    return photoPath('banner', BANNER_PICKS[name] ?? (collection >= 0 ? collection : hash(name)))
  }
  return null
}

/** GET /images/:kind/:name -> a stock photo, or the SVG placeholder (brand logos). */
export function imageHandler(req: Request, res: Response): void {
  const kind = String(req.params.kind ?? '')
  const name = String(req.params.name ?? '').replace(/\.(jpg|svg)$/, '')
  const file = resolvePhoto(kind, name)
  if (file && existsSync(file)) {
    res.setHeader('Cache-Control', 'public, max-age=86400')
    res.sendFile(file)
    return
  }
  placeholderImage(req, res)
}
