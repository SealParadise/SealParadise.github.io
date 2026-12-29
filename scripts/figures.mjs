// Optional, offline encoding. No changes to original files, links or sizes.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { parseFragment } from 'parse5'
import { attribute, elements } from './html.mjs'
import { absolute, losslessFigure, readPosts } from './content.mjs'

const seen = new Set()
let count = 0
for (const post of readPosts()) {
  for (const node of elements(parseFragment(post.html))) {
    if (node.tagName !== 'img' || attribute(node, 'srcset')) continue
    const src = new URL(attribute(node, 'src'), absolute(post.url))
    const file = '.' + decodeURIComponent(src.pathname)
    const bytes = readFileSync(file)
    const target = losslessFigure(file, bytes)
    if (!target || seen.has(target) || existsSync('.' + target)) continue
    seen.add(target)
    const options = ['-quiet', '-z', '6', '-exact', '-metadata', 'icc', file, '-o', '-']
    const encoded = execFileSync('cwebp', options, { maxBuffer: Math.max(2**20, bytes.length * 2) })
    if (encoded.length > bytes.length / 2) continue
    mkdirSync('assets/figures', { recursive: true })
    writeFileSync('.' + target, encoded)
    count++
  }
}
console.log(`新增 ${count} 张无损插图。运行 npm run build 更新引用。`)
