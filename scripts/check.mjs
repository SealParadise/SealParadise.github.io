import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { parse } from 'parse5'
import { attribute as attr, elements, textOf } from './html.mjs'
import { read, readPosts, site } from './content.mjs'
import { fish } from './fishing.mjs'

const posts = readPosts()
const search = read('search.xml')
const atom = read('atom.xml')
const map = read('sitemap.xml')
const paths = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
paths.push('/404.html')
const urls = new Set(paths)
assert.equal(paths.length, urls.size, '站点地图含有重复路径')
assert.equal((search.match(/<entry>/g) || []).length, posts.length)
assert.equal((atom.match(/<entry>/g) || []).length, Math.min(posts.length, 20))
assert.deepEqual([...search.matchAll(/<url>(.*?)<\/url>/g)].map(m => m[1]), posts.map(p => p.url))

// macOS normally ignores case, GitHub Pages does not.
const dirs = new Map()
const ids = new Map()
const anchors = []
const links = new Map()
let checked = 0
function checkPath(from, url) {
  let path = decodeURIComponent(url.pathname)
  if (path.endsWith('/')) path += 'index.html'
  let parent = '.'
  for (const name of path.slice(1).split('/')) {
    if (!dirs.has(parent)) dirs.set(parent, new Set(readdirSync(parent)))
    assert(dirs.get(parent).has(name), `${from} 引用了不存在的路径 ${path}`)
    parent += '/' + name
  }
  if (url.hash && path.endsWith('.html')) anchors.push([path, decodeURIComponent(url.hash.slice(1)), from])
  checked++
  return path
}

for (const path of paths) {
  const url = new URL(path, site.url)
  const file = checkPath(path, url)
  const html = read('.' + file)
  const nodes = [...elements(parse(html))]
  const targets = new Set()
  const refs = []
  let titles = 0
  for (const node of nodes) {
    const tag = node.tagName
    const id = attr(node, 'id')
    if (id) {
      assert(!targets.has(id), `${path} 含有重复 id ${id}`)
      targets.add(id)
    }
    if (tag === 'h1') {
      assert(textOf(node).trim())
      titles++
    }
    if (tag === 'img') assert.notEqual(attr(node, 'alt'), undefined, path)
    for (const name of ['src', 'href', 'data-preview', 'poster']) {
      const raw = attr(node, name)
      if (!raw) continue
      const target = new URL(raw, url)
      if (tag !== 'a' && attr(node, 'rel') !== 'canonical') {
        assert.equal(target.origin, site.url, `外部资源 ${path} → ${raw}`)
      }
      if (target.origin !== site.url) continue
      checkPath(path, target)
      if (tag === 'a') refs.push(target.pathname)
    }
  }
  assert.equal(titles, 1, path)
  ids.set(file, targets)
  links.set(path, refs)
}
for (const [file, fragment, from] of anchors) {
  assert(ids.get(file)?.has(fragment), `${from} → ${file}#${fragment} 的目标不存在`)
}

for (const file of ['style.css', 'article.css', 'fishing.css']) {
  for (const [, src] of read('assets/' + file).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
    const url = new URL(src, site.url + '/assets/' + file)
    assert.equal(url.origin, site.url, src)
    checkPath(file, url)
  }
}

// The printable plate has nine places. IDs also identify the reader's
// discoveries, so a duplicated ID would unlock two cards at once.
assert.equal(fish.length, 9, '九鱼图需要九封鱼笺')
assert.equal(new Set(fish.map(item => item.id)).size, fish.length, '鱼笺 id 重复')
for (const item of fish) {
  assert.match(item.id, /^[a-z0-9-]+$/)
  assert(item.name && item.alt && item.note.trim().split('\n').length === 2, `请检查 ${item.id} 的鱼名、插画描述和两行短笺`)
  assert(posts.some(post => post.url === item.post), `请更新 ${item.name} 的文章路径 ${item.post}`)
  assert(links.get('/fishing/').includes(new URL(item.post, site.url).pathname), item.name)
}
for (const [, src] of read('assets/fishing.js').matchAll(/from ['"](.+?)['"]/g)) {
  const url = new URL(src, site.url + '/assets/fishing.js')
  assert.equal(url.origin, site.url, src)
  checkPath('fishing.js', url)
}

const reachable = new Set(['/'])
for (const path of reachable) {
  for (const target of links.get(path) ?? []) if (urls.has(target)) reachable.add(target)
}
for (const url of paths) {
  if (url !== '/404.html') assert(reachable.has(url), `无站内入口 ${url}`)
}

for (const post of posts) {
  const path = new URL(post.url, site.url).pathname
  assert(urls.has(path), `缺少文章页面 ${path}`)
  if (post.pdf) {
    const pdf = readFileSync(post.url.slice(1) + post.pdf)
    assert(pdf.subarray(0, 1024).includes('%PDF-') && pdf.subarray(-2048).includes('%%EOF'), post.pdf)
    assert(links.get(path).includes(new URL(encodeURIComponent(post.pdf), site.url + path).pathname))
  }
}
console.log(`检查通过。${paths.length} 个页面，${posts.length} 篇文章，${checked} 个站内引用，${posts.filter(p => p.pdf).length} 个 PDF。`)
