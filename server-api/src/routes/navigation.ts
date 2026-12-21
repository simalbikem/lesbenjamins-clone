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
    { label: 'İndirim', link: '/sale' },
    { label: 'Kadın', link: '/collections/women' },
    { label: 'Erkek', link: '/collections/men' },
    { label: 'Yeni', link: '/collections/new-arrivals' },
    {
      label: 'Klasikler',
      link: '/collections/essentials-line',
      children: [
        { label: 'Seriye göre', link: '/collections/essentials-line', children: [
          { label: 'Erkek', link: '/collections/men' },
          { label: 'Kadın', link: '/collections/women' },
          { label: 'Çocuk', link: '/collections/kids' },
        ] },
        { label: 'Giyim', link: '/collections/all', children: clothing.map(toItem) },
      ],
    },
    {
      label: 'Koleksiyonlar',
      link: '/collections/all',
      children: [
        { label: 'Sezonlar', link: '/collections/all', children: seasons.map(toItem) },
        { label: 'İş birlikleri', link: '/collections/all', children: collabs.map((b) => ({ label: b.name, link: `/collabs/${b.slug}` })) },
        { label: 'Drops', link: '/collections/all', children: drops.map(toItem) },
        { label: 'Temel Parçalar', link: '/collections/essentials-line' },
      ],
    },
    { label: 'Aksesuarlar', link: '/collections/accessories', children: accessories.map(toItem) },
    { label: 'Halo', link: '/collabs/halo', secondary: true },
    { label: 'Core', link: '/collabs/core', secondary: true },
  ]
  send(req, res, menu)
})
