import { existsSync, mkdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { absolute, esc, groupBy, read, readPosts, site, taxonomy } from './content.mjs'
import { page } from './layout.mjs'
import { home, listing, topics, pageSize, paged } from './listings.mjs'
import { article, about, friends, notFound } from './pages.mjs'
import { fishing } from './fishing.mjs'
import { library } from './library.mjs'
import { shelves, lesson } from './shelves.mjs'
import { observatory } from './observatory.mjs'
import { walk, itinerary, tickets } from './walk.mjs'
import { booth } from './booth.mjs'
import { train } from './train.mjs'
import { voyage } from './voyage.mjs'
import { theatre } from './theatre.mjs'
import { stars, starPath, starStamp } from './constellations.mjs'
import { postcards, qr } from './postcards.mjs'
import { books, stampPath, festivalPanel } from './festivals.mjs'
import { festivalStamp } from '../assets/festival-art.js'
import { newStamp } from '../assets/festival-props.js'
import { termStamp } from '../assets/festival-term-art.js'

const posts = readPosts()
const years = groupBy(posts, 'year')
const data = { posts, years, tags: groupBy(posts, 'tags'), categories: groupBy(posts, 'category'), courses: shelves(posts) }
const output = new Map()

function add(url, props) {
  if (output.has(url)) throw Error(`两个页面使用了同一地址：${url}`)
  output.set(url, page({ url, ...props }).replace(/^[ \t]+$/gm, ''))
}

function paginated(base, items, name, active) {
  for (let offset = 0; offset < items.length; offset += pageSize) {
    const n = offset / pageSize + 1
    const batch = items.slice(offset, offset + pageSize)
    const title = n === 1 ? name : `${name || '全部文章'} · 第 ${n} 页`
    const body = base === '/' ? home(batch, n, data)
      : listing(batch, base, n, items.length, name, data)
    add(paged(base, n), { active, title, body })
  }
}

if (!posts.length) throw Error('没有可发布的文章')
paginated('/', posts, '', '/')
paginated('/archives/', posts, '文章归档', '/archives/')
for (const [year, items] of years) {
  const path = `/archives/${year}/`
  paginated(path, items, `${year} 年`, '/archives/')
  for (const [month, entries] of groupBy(items, 'month')) {
    paginated(`${path}${month}/`, entries, `${year} 年 ${Number(month)} 月`, '/archives/')
  }
}
for (const type of ['categories', 'tags']) {
  const active = `/${type}/`
  add(active, { active, title: type === 'tags' ? '全部标签' : '文章分类', body: topics(data, type) })
  for (const [label, items] of data[type]) {
    paginated(taxonomy(type, label), items, label, active)
  }
}
posts.forEach((post, index) => {
  add(post.url, { title: post.title, description: post.summary, cover: post.cover,
    post, type: 'post', body: article(post, index, data) })
})
add('/about/', { active: '/about/', title: '关于我', body: about(data) })
add('/friends/', { active: '/friends/', title: '友情链接', body: friends() })
add('/fishing/', fishing(posts))
add('/library/', library(data))
add('/observatory/', observatory())
add('/walk/', walk())
add('/booth/', booth())
add('/train/', train(posts))
add('/voyage/', voyage(posts))
add('/voyage/theatre/', theatre())
add('/postcards/', postcards(data))
add('/404.html', { title: '找不到页面', type: 'missing', body: notFound(posts) })

// Preserve the original Atom IDs so feed readers recognise earlier subscriptions.
function feed() {
  const oldID = url => esc(absolute(url).replace(/^https:/, 'http:'))
  const iso = date => new Date(date).toISOString()
  const recent = posts.slice(0, 20)
  const updated = new Date(Math.max(...recent.map(post => Date.parse(post.updated))))
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN">
  <title>${esc(site.name)}</title>
  <subtitle>${esc(site.description)}</subtitle>
  <link href="${absolute('/atom.xml')}" rel="self"/>
  <link href="${absolute('/')}"/>
  <updated>${iso(updated)}</updated>
  <id>${oldID('/')}</id>
  <author><name>${esc(site.author)}</name></author>
  ${recent.map(post => `<entry>
    <title>${esc(post.title)}</title>
    <link href="${absolute(post.url)}"/>
    <id>${oldID(post.url)}</id>
    <published>${iso(post.date)}</published>
    <updated>${iso(post.updated)}</updated>
    <summary>${esc(post.summary)}</summary>
    ${[...new Set([post.category, ...post.tags])].map(t => `<category term="${esc(t)}"/>`).join('')}
  </entry>`).join('\n  ')}
</feed>
`
}

function search() {
  const topic = ({ number, title }) => number ? `\n    <lesson>${esc(title)}</lesson>` : ''
  const pdf = post => post.pdf ? `\n    <pdf pages="${post.pages || ''}"/>` : ''
  return `<?xml version="1.0" encoding="utf-8"?>
<search>
  ${posts.map(post => `<entry>
    <title>${esc(post.title)}</title>
    <link href="${post.url}"/><url>${post.url}</url><date>${post.day}</date>
    <categories><category>${esc(post.category)}</category></categories>
    <tags>${post.tags.map(tag => `<tag>${esc(tag)}</tag>`).join('')}</tags>
    <summary>${esc(post.summary)}</summary>${topic(lesson(post))}${pdf(post)}
    <content>${esc(post.text)}</content>${post.outline.map(({ id, at, title }) =>
      `<section id="${esc(id)}" at="${at}" length="${title.length}"/>`).join('')}
  </entry>`).join('\n  ')}
</search>
`
}

function sitemap() {
  const paths = [...output.keys()].filter(url => url !== '/404.html')
  return `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${paths.map(url => `<url><loc>${esc(absolute(url))}</loc></url>`).join('\n  ')}
</urlset>
`
}

const map = sitemap()
const count = output.size
output.set('/atom.xml', feed())
output.set('/search.xml', search())
output.set('/sitemap.xml', map)
output.set('/robots.txt', `User-agent: *\nAllow: /\nDisallow: /content/\nDisallow: /scripts/\nSitemap: ${absolute('/sitemap.xml')}\n`)
output.set('/.nojekyll', '')
output.set('/assets/festival-panel.html', festivalPanel())
output.set('/assets/book-codes.json', JSON.stringify(Object.fromEntries(
  posts.map(p => [new URL(absolute(p.url)).pathname, qr(p.url)]))) + '\n')
// Print one compact batch (only routes with this starting point). No code
// tables or QR generator are part of an ordinary trip to the map.
for (const [first, paths] of Object.entries(Object.groupBy(tickets(), path => path[0]))) {
  const matrix = paths.map(path => [path.join('.'), qr(itinerary(path))])
  output.set('/assets/routes/' + first + '.json', JSON.stringify(Object.fromEntries(matrix)) + '\n')
}
for (const star of stars) output.set(starPath(star.id), starStamp(star))
for (const book of books) {
  const draw = book.id === 'terms' ? termStamp : book.id === 'coast' ? festivalStamp : newStamp
  for (const { id } of book.stamps) output.set(stampPath(id), draw(id))
}

// Only retire generated pages listed in the previous sitemap. Assets and
// hand-written pages never belong to this cleanup.
const stale = []
if (existsSync('sitemap.xml')) {
  for (const [, loc] of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)) {
    const url = new URL(loc)
    const path = decodeURIComponent(url.pathname)
    if (url.origin !== site.url || output.has(path) || !path.endsWith('/') ||
        path.includes('..') || path.includes('\\') || path.startsWith('//')) continue
    const old = path.slice(1) + 'index.html'
    if (existsSync(old) && read(old).includes('<meta name="generator" content="SealParadise">')) {
      stale.push(old)
    }
  }
}
let changed = 0
for (const [url, html] of output) {
  const file = url.slice(1) + (url.endsWith('/') ? 'index.html' : '')
  if (existsSync(file) && read(file) === html) continue
  if (process.argv.includes('--check')) throw Error('请先运行 npm run build 更新 ' + file)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  changed++
}
for (const file of stale) {
  if (process.argv.includes('--check')) throw Error('请先运行 npm run build 清理旧页面 ' + file)
  unlinkSync(file)
  changed++
}
console.log(`${posts.length} 篇文章，${count} 个页面，${data.categories.size} 个分类，${data.tags.size} 个标签。已更新 ${changed} 个文件。`)
