import { Router } from 'express'
import { db } from '../data.js'
import { send } from '../lib/respond.js'

export const navigationRouter = Router()

export interface MenuItem {
  label: string
  link: string
  children?: MenuItem[]
}

/** GET /api/menu  header navigation, built from the catalog data */
navigationRouter.get('/', (req, res) => {
  const seasons = db.collections.filter((c) => c.type === 'season')
  const drops = db.collections.filter((c) => c.type === 'drop')
  const collabs = db.brands.filter((b) => b.name.includes(' x '))
  const accessories = db.categories.filter((c) => c.parentId !== null)
  const menu: MenuItem[] = [
    {
      label: 'Collections',
      link: '/collections/all',
      children: [
        { label: 'Seasons', link: '/collections/all', children: seasons.map((c) => ({ label: c.name, link: `/collections/${c.slug}` })) },
        { label: 'Collabs', link: '/collections/all', children: collabs.map((b) => ({ label: b.name, link: `/collabs/${b.slug}` })) },
        { label: 'Drops', link: '/collections/all', children: drops.map((c) => ({ label: c.name, link: `/collections/${c.slug}` })) },
        { label: 'Essentials', link: '/collections/essentials-line' },
      ],
    },
    {
      label: 'Classics',
      link: '/collections/all',
      children: [
        { label: 'Men', link: '/collections/men' },
        { label: 'Women', link: '/collections/women' },
        { label: 'Kids', link: '/collections/kids' },
      ],
    },
    { label: 'Halo', link: '/collabs/halo' },
    { label: 'Core', link: '/collabs/core' },
    {
      label: 'Accessories',
      link: '/collections/accessories',
      children: accessories.map((c) => ({ label: c.name, link: `/collections/${c.slug}` })),
    },
    { label: 'Sale', link: '/sale' },
  ]
  send(req, res, menu)
})
