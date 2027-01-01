// Optional, offline encoding. No changes to original files, links or sizes.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { parseFragment } from 'parse5'
import { attribute, elements } from './html.mjs'
import { absolute, figureVariant, readPosts } from './content.mjs'

const seen = new Set()
let count = 0
for (const post of readPosts()) {
  for (const node of elements(parseFragment(post.html))) {
    if (node.tagName !== 'img' || attribute(node, 'srcset')) continue
    const src = new URL(attribute(node, 'src'), absolute(post.url))
    const file = '.' + decodeURIComponent(src.pathname)
    const bytes = readFileSync(file)
    const variant = figureVariant(file, bytes, attribute(node, 'data-photo') !== undefined)
    if (!variant) continue
    const { src: target, width } = variant
    if (seen.has(target) || existsSync('.' + target)) continue
    seen.add(target)
    const encode = width
      ? ['-q', '80', '-m', '6', '-sharp_yuv', '-resize', String(width), '0']
      : ['-z', '6', '-exact']
    const options = ['-quiet', ...encode, '-metadata', 'icc', file, '-o', '-']
    const encoded = execFileSync('cwebp', options, { maxBuffer: Math.max(2**20, bytes.length * 2) })
    if (encoded.length > bytes.length / 2) continue
    mkdirSync('assets/figures', { recursive: true })
    writeFileSync('.' + target, encoded)
    count++
  }
}
console.log(`新增 ${count} 张 WebP 插图。运行 npm run build 更新引用。`)
