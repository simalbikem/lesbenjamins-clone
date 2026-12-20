/**
 * Placeholder image service. Returns a simple SVG so the app never uses
 * photos from the target site. The color is derived from the file name.
 */
import type { Request, Response } from 'express'

const PALETTE = ['#e8e2d6', '#d9d4cc', '#cfd6d3', '#e3d9d0', '#d6d1c4', '#dcd7e0', '#c9c4bb', '#e6e1da']

function hash(text: string): number {
  let h = 0
  for (const char of text) h = (h * 31 + char.charCodeAt(0)) >>> 0
  return h
}

function escapeXml(text: string): string {
  return text.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export function placeholderImage(req: Request, res: Response): void {
  const kind = String(req.params.kind ?? 'image')
  const name = String(req.params.name ?? 'image').replace(/\.svg$/, '')
  const size = kind === 'banner' ? { w: 1600, h: 800 } : kind === 'brand' ? { w: 400, h: 400 } : { w: 600, h: 800 }
  const bg = PALETTE[hash(name) % PALETTE.length] ?? '#e8e2d6'
  // Banners carry their own headline, so they get no label. Brand logos show initials.
  const words = name.replace(/-(logo|banner|collection)$/, '').split('-').filter((w) => w !== 'x')
  const label = kind === 'banner' ? ''
    : kind === 'brand' ? escapeXml(words.map((w) => w.charAt(0)).join('').toUpperCase())
    : escapeXml(name.replace(/-/g, ' ').toUpperCase())
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.w}" height="${size.h}" viewBox="0 0 ${size.w} ${size.h}">
<rect width="100%" height="100%" fill="${bg}"/>
<text x="50%" y="50%" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(size.w / 22)}" fill="#55524c" text-anchor="middle" dominant-baseline="middle" letter-spacing="2">${label}</text>
</svg>`
  res.setHeader('Content-Type', 'image/svg+xml')
  res.setHeader('Cache-Control', 'public, max-age=86400')
  res.send(svg)
}
