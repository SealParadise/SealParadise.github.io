// Optional publishing step. The regular build and checks only need Node.js.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { coverPath, readPosts, site } from './content.mjs'
import { variants } from './covers.mjs'
import { scenes } from './postcards.mjs'

mkdirSync('assets/thumbs', { recursive: true })
let count = 0
const panoramas = scenes.map(p => '/assets/art/postcards/' + p.id + '.webp')
const stamps = scenes.map(p => coverPath(p.stamp))
for (const src of new Set([...readPosts().map(p => p.cover), site.avatar, ...panoramas, ...stamps])) {
  for (const variant of variants(src)) {
    const file = '.' + variant.src
    if (existsSync(file) || (src === site.avatar && variant.width > 192)) continue
    const args = ['-quiet', '-q', '78', '-m', '6', '-sharp_yuv', '-resize', String(variant.width), '0', '.' + src, '-o', '-']
    writeFileSync(file, execFileSync('cwebp', args))
    count++
  }
}
console.log(`新增 ${count} 张缩略图。运行 npm run build 更新引用。`)
