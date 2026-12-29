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
  const steps = src.startsWith('/assets/art/postcards/') ? [288, 704, 1120] : [192, 256, 320, 384, 480]
  const sizes = steps.filter(size => size * 1.2 < width)
  const sources = sizes.map(w => ({ width: w, src: '/assets/thumbs/' + stem + '-' + w + '.webp' }))
  sources.push({ width, src })
  cache.set(src, sources)
  return sources
}

export function smallArt(src, minimum = 0) {
  return variants(src).find(v => v.width >= minimum && existsSync('.' + v.src))?.src || src
}

export function widths(src, sizes) {
  const sources = variants(src).filter(v => existsSync('.' + v.src))
  const set = sources.map(v => esc(v.src) + ' ' + v.width + 'w').join(', ')
  return sources.length > 1 ? ` srcset="${set}" sizes="${sizes}"` : ''
}

export function coverImage(src) {
  const sizes = 'auto, (max-width: 620px) 42vw, (max-width: 980px) 31vw, 240px'
  return `<img src="${esc(src)}" width="480" height="320" alt="" decoding="async" loading="lazy"${widths(src, sizes)}>`
}
