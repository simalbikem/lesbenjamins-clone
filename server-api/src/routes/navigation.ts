import { Router } from 'express'
import type { MenuItem } from '../../../types/ui.js'
import { db } from '../data.js'
import { send } from '../lib/respond.js'

export const navigationRouter = Router()

/** GET /api/menu  header navigation, built from the catalog data */
navigationRouter.get('/', (req, res) => {
  const seasons = db.collections.filter((c) => c.type === 'season')
  const drops = db.collections.filter((c) => c.type === 'drop')
  const collabs = db.brands.filter((b) => b.name.includes(' x '))
  const accessories = db.categories.filter((c) => c.parentId !== null)
  const clothing = db.categories.filter((c) => c.parentId === null && c.slug !== 'accessories')
  const toItem = (c: { name: string; slug: string }): MenuItem => ({ label: c.name, link: `/collections/${c.slug}` })
  const menu: MenuItem[] = [
    { label: 'Sale', link: '/sale' },
    { label: 'Women', link: '/collections/women' },
    { label: 'Men', link: '/collections/men' },
    { label: 'New', link: '/collections/new-arrivals' },
    {
      label: 'Classics',
      link: '/collections/essentials-line',
      children: [
        { label: 'Shop by line', link: '/collections/essentials-line', children: [
          { label: 'Men', link: '/collections/men' },
          { label: 'Women', link: '/collections/women' },
          { label: 'Kids', link: '/collections/kids' },
        ] },
        { label: 'Clothing', link: '/collections/all', children: clothing.map(toItem) },
      ],
    },
    {
      label: 'Collections',
      link: '/collections/all',
      children: [
        { label: 'Seasons', link: '/collections/all', children: seasons.map(toItem) },
        { label: 'Collabs', link: '/collections/all', children: collabs.map((b) => ({ label: b.name, link: `/collabs/${b.slug}` })) },
        { label: 'Drops', link: '/collections/all', children: drops.map(toItem) },
        { label: 'Essentials', link: '/collections/essentials-line' },
      ],
    },
    { label: 'Accessories', link: '/collections/accessories', children: accessories.map(toItem) },
    { label: 'Halo', link: '/collabs/halo', secondary: true },
    { label: 'Core', link: '/collabs/core', secondary: true },
  ]
  send(req, res, menu)
})
