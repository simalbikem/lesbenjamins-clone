/** Loads the JSON catalog once at startup. */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Banner, Brand, Campaign, Category, Collection, Product } from '../../types/catalog.js'

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')

function load<T>(name: string): T {
  return JSON.parse(readFileSync(join(dataDir, `${name}.json`), 'utf8')) as T
}

export const db = {
  products: load<Product[]>('products'),
  categories: load<Category[]>('categories'),
  brands: load<Brand[]>('brands'),
  collections: load<Collection[]>('collections'),
  campaigns: load<Campaign[]>('campaigns'),
  banners: load<Banner[]>('banners'),
}
