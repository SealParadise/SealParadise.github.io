import { hash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { basename, extname } from 'node:path'
import { imageSize } from 'image-size'
import { esc } from './content.mjs'

export const landscapes = ['coast', 'moonlight', 'fishing/day', 'fishing/night']
  .flatMap(name => [name, name + '-small'])
  .concat('friends')

// Thumbnails are an optional, offline optimisation. A new or replaced painting
// immediately falls back to the original, even on a machine without cwebp.
const cache = new Map()
export function variants(src) {
  if (cache.has(src)) return cache.get(src)
  const image = readFileSync('.' + src)
  const { width } = imageSize(image)
  const stem = basename(src, extname(src)) + '-' + hash('sha256', image).slice(0, 8)
  const steps = src.startsWith('/assets/art/postcards/') ? [288, 704, 1120] : [192, 256, 320, 384, 480, 768]
  const sizes = steps.filter(size => size * 1.2 < width)
  const sources = sizes.map(w => ({ width: w, src: '/assets/thumbs/' + stem + '-' + w + '.webp' }))
  sources.push({ width, src })
  cache.set(src, sources)
  return sources
}

export function smallArt(src, minimum = 0) {
  return variants(src).find(v => v.width >= minimum && existsSync('.' + v.src))?.src || src
}

export function widths(src, sizes, limit) {
  const available = variants(src).filter(v => existsSync('.' + v.src))
  // Cap the feed only if that rendition was actually built. A fresh painting
  // without thumbnails still needs a usable full-size source.
  const sources = available.some(v => v.width === limit) ? available.filter(v => v.width <= limit) : available
  const set = sources.map(v => esc(v.src) + ' ' + v.width + 'w').join(', ')
  return sources.length > 1 || sources[0].src !== src ? ` srcset="${set}" sizes="${sizes}"` : ''
}

export function coverStyle(post) {
  return post.coverPosition ? ` style="object-position:${post.coverPosition}"` : ''
}

export function coverImage(post) {
  // Fallback for browsers without auto sizes. Match .wrap, .two-columns and
  // the 31% / 29% list column inside the card's padding and border.
  const sizes = 'auto, (max-width: 620px) calc(28.21vw - 8px), (max-width: 730px) calc(28.21vw - 9px), ' +
    '(max-width: 980px) calc(26.68vw - 10.44px), (max-width: 1150px) calc(26.68vw - 91.06px), ' +
    '(max-width: 1288px) calc(26.1vw - 103.24px), 234px'
  return `<img src="${esc(post.cover)}" width="480" height="320" alt="" decoding="async" loading="lazy"${coverStyle(post)}${widths(post.cover, sizes, 768)}>`
}
