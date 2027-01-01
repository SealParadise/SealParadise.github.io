import assert from 'node:assert/strict'
import { hash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { parse, parseFragment } from 'parse5'
import { imageSize } from 'image-size'
import { attribute as attr, elements, textOf } from './html.mjs'
import { figureVariant, read, readPosts, site } from './content.mjs'
import { landscapes as backgrounds, smallArt, variants } from './covers.mjs'
import { pageSize } from './listings.mjs'
import { fish } from './fishing.mjs'
import { books, festivals, stampPath } from './festivals.mjs'
import { scenes } from './postcards.mjs'
import { checkLibrary, checkSearch, courseChecks } from './check-library.mjs'
import { checkSky } from './check-sky.mjs'
import { checkBooth, checkWalk } from './check-walk.mjs'
import { checkTheatre, checkVoyage } from './check-voyage.mjs'
import { checkTrain } from './check-train.mjs'
import { captainIcon } from './vessel.mjs'
import { stars } from './constellations.mjs'
import { prepare } from '../assets/festival-stage.js'
import { festivalsOn, nextDates, untilMidnight, solarTerms, solarDates, calendarYear } from '../assets/festival-calendar.js'
import { decodeCard, encodeCard, limits } from '../assets/postcard-data.js'
import { directions } from '../assets/missing.js'

const posts = readPosts()
// A new post remains publishable before the optional encoders are installed.
const paintings = new Map()
for (const post of posts) {
  const id = hash('sha256', readFileSync('.' + post.cover))
  if (paintings.has(id)) console.warn('封面重复', post.url, paintings.get(id))
  else paintings.set(id, post.url)
  const missing = variants(post.cover).filter(v => !existsSync('.' + v.src))
  if (missing.length) console.warn('可用 npm run thumbnails 补齐封面尺寸', post.url, missing.map(v => v.width))
}
const search = read('search.xml')
const atom = read('atom.xml')
const map = read('sitemap.xml')
const paths = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
paths.push('/404.html')
const urls = new Set(paths)
assert.equal(paths.length, urls.size, '站点地图含有重复路径')
assert.equal((atom.match(/<entry>/g) || []).length, Math.min(posts.length, 20))

// macOS normally ignores case, GitHub Pages does not.
const dirs = new Map()
const ids = new Map()
const anchors = []
const links = new Map()
const enclosures = new Map()
const codes = JSON.parse(read('assets/book-codes.json'))
assert.equal(Object.keys(codes).length, posts.length)
const invitations = new Map()
const nightPages = []
const meadowPages = []
const album = []
const holidayStamps = []
const widths = new Map()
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

checkSearch(posts, search, checkPath)
const checkCourse = courseChecks(posts)
for (const path of paths) {
  const url = new URL(path, site.url)
  const file = checkPath(path, url)
  const html = read('.' + file)
  const nodes = [...elements(parse(html, { scriptingEnabled: false }))]
  checkCourse(path, nodes)
  if (path === '/library/') checkLibrary(nodes, posts)
  if (path === '/walk/') checkWalk(nodes)
  if (path === '/booth/') checkBooth(nodes)
  if (path === '/train/') checkTrain(nodes, posts)
  else assert.doesNotMatch(html, /\/assets\/(?:train|mist)\./, path + ' 提前加载了慢车')
  if (path === '/voyage/') checkVoyage(nodes)
  else assert.doesNotMatch(html, /\/assets\/(?:voyage|channel)\./, path + ' 提前加载了海图')
  if (path === '/voyage/theatre/') checkTheatre(nodes)
  else assert(!html.includes('/assets/theatre.'), path + ' 提前加载了纸剧场')
  if (path === '/404.html') {
    const nav = nodes.find(n => attr(n, 'data-directory'))
    const directory = JSON.parse(attr(nav, 'data-directory'))
    assert.deepEqual(directory, posts.map(p => [p.url, p.title, p.pdf || '']))
    for (const [url] of directory) checkPath('404 指路牌', new URL(url, site.url))
    const sample = [['/2026/12/29/sea-breeze/', '海风吹来的明信片', 'coast.pdf']]
    for (const part of ['sea-breeze/index.html', 'Sea-Breeze.html', 'sea-breze', '2026-12-29-sea-breeze.md',
      encodeURIComponent('海风吹来的明信片'), 'Coast.PDF']) {
      assert.deepEqual(directions('/old/' + part, sample), [sample[0].slice(0, 2)])
    }
    for (const invalid of ['/404.html', '/%EF%ZZ', '/', '/%3Cscript%3E', '/who']) {
      assert.deepEqual(directions(invalid, sample), [])
    }
  }
  assert(!nodes.some(n => ['script', 'link'].includes(n.tagName) &&
    /(?:search\.xml|\/(?:search|lamp|outline|loupe|bookmark|backup|surf|paper|book-print|star-print|walk-print|booth-print|train-print|train-sketch)\.(?:css|js)|\/routes\/[^/]+\.json|book-codes\.json|\.pdf)$/i
      .test(attr(n, 'src') || attr(n, 'href'))), path + ' 提前加载了按需功能')
  if (path === '/postcards/' || path === '/library/') {
    assert(!html.includes('data-qr=') && !html.includes('book-codes.json'), '保存图片时再载入二维码')
  }
  if (path === '/') {
    const shell = nodes.find(n => attr(n, 'id') === 'festivals')
    const names = JSON.parse(attr(shell, 'data-books'))
    for (const volume of books) {
      assert.deepEqual(Object.entries(names[volume.id]), volume.stamps.map(item => [item.id, item.name]))
    }
    assert(!html.includes('data-festival=') && !html.includes('/assets/festival.'), '首页应按需打开邮册')
    const panel = checkPath(path, new URL('/assets/festival-panel.html', url))
    nodes.push(...elements(parseFragment(read('.' + panel))))
  }
  if (path === '/' || /^\/page\/\d+\/$/.test(path)) {
    const start = (Number(path.split('/')[2] || 1) - 1) * pageSize
    const thumbnails = nodes.filter(n => attr(n, 'class') === 'thumb')
    assert.equal(thumbnails.length, posts.slice(start, start + pageSize).length, path)
    for (const [i, thumbnail] of thumbnails.entries()) {
      const post = posts[start + i]
      assert.equal(thumbnail.childNodes.some(n => n.tagName === 'template'), i >= 3)
      assert.equal(thumbnail.childNodes.some(n => n.tagName === 'noscript'), i >= 3)
      assert.equal(attr(thumbnail, 'data-wide') !== undefined, Boolean(post.coverWide))
      const images = [...elements(thumbnail)].filter(n => n.tagName === 'img')
      for (const img of images) {
        assert.equal(attr(img, 'style'), post.coverPosition && 'object-position:' + post.coverPosition, post.url)
      }
      const img = images[0]
      assert.equal(attr(img, 'src'), post.cover)
      const largest = attr(img, 'srcset')?.split(', ').at(-1).split(' ')[0] || post.cover
      assert.equal(largest, smallArt(post.cover, 768), post.url)
    }
  }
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
    const srcset = attr(node, 'srcset')
    if (srcset) {
      let last = 0
      for (const entry of srcset.split(',')) {
        const figure = /^(\/assets\/figures\/[a-f0-9]+(?:-\d+)?\.webp) 1x$/.exec(entry.trim())
        if (figure) {
          const file = checkPath(path, new URL(figure[1], url))
          const src = decodeURIComponent(new URL(attr(node, 'src'), url).pathname)
          const original = readFileSync('.' + src)
          const variant = figureVariant(src, original, attr(node, 'data-photo') !== undefined)
          assert.equal(file, variant?.src, src)
          const webp = readFileSync('.' + file)
          const { width, height } = imageSize(webp)
          const w = Number(attr(node, 'width')), h = Number(attr(node, 'height'))
          assert.equal(width, variant.width || w, src)
          assert(Math.abs(height - h * width / w) < 1, src)
          if (!variant.width) assert(webp.includes('VP8L'), file)
          assert(webp.length <= original.length / 2, file)
          continue
        }
        const [, src, width] = /^(.+) (\d+)w$/.exec(entry.trim())
        const picture = new URL(src, url)
        assert.equal(picture.origin, site.url, src)
        const asset = checkPath(path, picture)
        if (!widths.has(asset)) widths.set(asset, imageSize(readFileSync('.' + asset)).width)
        assert.equal(widths.get(asset), Number(width), '缩略图实际宽度与标注不符 ' + asset)
        assert(Number(width) > last)
        last = Number(width)
      }
    }
    if (attr(node, 'data-volume')) {
      const volume = books.find(b => b.id === attr(node, 'data-volume'))
      assert(volume && attr(node, 'data-name') === volume.name)
      if (volume.id === 'terms') assert.deepEqual(attr(node, 'data-order').split(' '), solarTerms)
      const key = path === '/' ? 'data-festival' : 'data-holiday'
      assert.deepEqual([...elements(node)].map(n => attr(n, key)).filter(Boolean), volume.stamps.map(s => s.id))
    }
    for (const [field, list] of [['data-festival', album], ['data-holiday', holidayStamps]]) {
      const holiday = attr(node, field)
      if (!holiday) continue
      assert.equal(path, list === album ? '/' : '/postcards/')
      const picture = [...elements(node)].find(n => n.tagName === 'img')
      assert.equal(attr(picture, 'src'), stampPath(holiday))
      list.push(holiday)
    }
    const letters = attr(node, 'data-letters')
    if (letters) {
      nightPages.push(path)
      assert.deepEqual(JSON.parse(letters), site.goodnights, '晚安灯塔的回信与配置不一致')
    }
    const daisies = attr(node, 'data-daisies')
    if (daisies) {
      meadowPages.push(path)
      assert.deepEqual(JSON.parse(daisies), site.daisies, '雏菊花环的回应与配置不一致')
      const parts = [...elements(node)]
      assert.equal(parts.filter(n => attr(n, 'class') === 'bloom').length, site.daisies.length)
      assert(parts.some(n => n.tagName === 'button' && attr(n, 'aria-label')), '请保留摸头按钮的无障碍名称')
    }
    if (path === '/postcards/' && tag === 'option' && attr(node, 'value')) {
      const href = new URL(attr(node, 'value'), site.url).pathname
      const qr = Buffer.from(codes[href], 'base64')
      assert(qr[0] && qr.length === 1 + Math.ceil(qr[0] ** 2 / 8), '随信二维码数据不完整')
      enclosures.set(attr(node, 'value'), textOf(node))
    }
    for (const name of ['src', 'href', 'data-preview', 'data-preview-cover', 'data-painting', 'poster']) {
      const raw = attr(node, name)
      if (!raw) continue
      if (tag === 'link' && attr(node, 'rel') === 'icon' && (path.startsWith('/voyage/') || path === '/train/')) {
        assert.equal(raw, captainIcon)
        continue
      }
      const target = new URL(raw, url)
      if (tag !== 'a' && attr(node, 'rel') !== 'canonical') {
        assert.equal(target.origin, site.url, `外部资源 ${path} → ${raw}`)
      }
      if (target.origin !== site.url) continue
      checkPath(path, target)
      if (tag === 'a') {
        refs.push(target.pathname)
        if (target.pathname === '/postcards/' && target.searchParams.has('post')) {
          invitations.set(path, target.searchParams.get('post'))
        }
      }
    }
  }
  assert.equal(titles, 1, path)
  ids.set(file, targets)
  links.set(path, refs)
}
for (const [file, fragment, from] of anchors) {
  assert(ids.get(file)?.has(fragment), `${from} → ${file}#${fragment} 的目标不存在`)
}
for (const scene of backgrounds) {
  const original = readFileSync('assets/art/' + scene + '.webp')
  const alternate = readFileSync('assets/art/' + scene + '.avif')
  const { width, height } = imageSize(original)
  const size = imageSize(alternate)
  assert.equal(size.width, width, scene)
  assert.equal(size.height, height, scene)
  assert(alternate.length < original.length, scene + ' 的首图备选文件过大')
}

assert.deepEqual(meadowPages, ['/'], '雏菊花环应只出现在首页')
assert(Array.isArray(site.daisies) && site.daisies.length === 3 &&
  site.daisies.every(s => typeof s === 'string' && s.trim()), '请为雏菊花环写好三句回应')
assert.deepEqual(nightPages, ['/'], '晚安灯塔应只出现在首页')
assert(Array.isArray(site.goodnights) && site.goodnights.length > 0, '请给晚安灯塔留一封回信')
for (const pair of site.goodnights) {
  assert(Array.isArray(pair) && pair.length === 2 && pair.every(s => typeof s === 'string' && s.trim()), '灯塔回信需包含问候和正文')
}
for (const file of readdirSync('assets').filter(name => name.endsWith('.css'))) {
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
for (const file of readdirSync('assets').filter(name => name.endsWith('.js'))) {
  for (const [, src] of read('assets/' + file).matchAll(/(?:from |import\()['"](.+?)['"]/g)) {
    const url = new URL(src, site.url + '/assets/' + file)
    assert.equal(url.origin, site.url, src)
    checkPath(file, url)
  }
}

// Existing links identify a picture and a stamp by ID, never by list position.
assert(links.get('/').includes('/postcards/'))
assert(links.get('/').includes('/library/'))
assert(links.get('/').includes('/observatory/'))
assert(links.get('/').includes('/walk/'))
assert(links.get('/archives/').includes('/train/'))
checkSky(posts)
assert(links.get('/fishing/').includes('/postcards/'))
const landscapes = new Set(scenes.map(p => p.id))
const stamps = [...scenes.map(p => p.stamp), ...fish.map(f => f.id), ...festivals.map(f => 'fest-' + f.id),
  ...stars.map(star => 'star-' + star.id)]
assert.equal(landscapes.size, scenes.length, '明信片风景 id 重复')
assert.equal(new Set(stamps).size, stamps.length, '邮票 id 重复')
assert(landscapes.has('huxi') && fish.some(f => f.id === 'dragon'), '请更新小海豹的来信')
for (const item of scenes) {
  assert.match(item.id, /^[a-z0-9-]+$/)
  assert.match(item.stamp, /^[a-z0-9-]+$/)
  assert(item.name && item.alt && item.stampName && item.notes.length > 1, item.id)
  assert(enclosures.has(item.post), `请更新${item.name}的文章路径`)
}
const sample = { scene: 'huxi', stamp: 'dragon', to: '海边的你', from: 'Seal', date: '2024-02-29', note: '你好 🦭\n# / ? & < >', post: '' }
assert.deepEqual(album, festivals.map(f => f.id), '节日邮册与配置不一致')
assert.deepEqual(holidayStamps, album, '邮局缺少节日纪念邮票')
assert.deepEqual(books.map(b => b.id), ['coast', 'seasons', 'letters', 'wonders', 'terms'])
assert.deepEqual(books[0].stamps.map(s => s.id),
  ['newyear', 'spring', 'lantern', 'tree', 'kids', 'dragon', 'qixi', 'moon', 'national', 'christmas'])
const sharedTerms = ['lichun', 'qingming', 'summer', 'winter']
assert.deepEqual(books[1].stamps.filter(s => solarTerms.includes(s.id)).map(s => s.id), sharedTerms)
assert.deepEqual(books.at(-1).stamps.map(s => s.id), solarTerms.filter(id => !sharedTerms.includes(id)))
assert.equal(solarTerms.map(id => festivals.find(item => item.id === id).name.replace('节', '')).join(''),
  '立春雨水惊蛰春分清明谷雨立夏小满芒种夏至小暑大暑立秋处暑白露秋分寒露霜降立冬小雪大雪冬至小寒大寒')
assert.match(books.at(-1).line, /^(?:[\u4e00-\u9fff]{6}，){3}[\u4e00-\u9fff]{6}。$/, '节气邮票背面每行六个字')
for (const volume of books) {
  assert(!album.includes(volume.id), '邮册与节日不能使用同一分享参数')
  assert.equal(volume.stamps.length, volume.id === 'terms' ? 20 : 10, volume.name)
  assert(volume.name && volume.line)
  for (const { id } of volume.stamps) {
    const attempts = ['lantern', 'april', 'post', 'qiufen', 'bailu'].includes(id) ? 3 : 1
    const solutions = new Set()
    for (let i = 0; i < attempts; i++) {
      const { art, spots, correct, choices, answer, slide, stopAt, inOrder, wipe } = await prepare(volume.id, id, i)
      assert.match(art, /viewBox="0 0 600 336"/)
      assert.doesNotMatch(art, /undefined|NaN|<script|<image/, id)
      if (answer) assert(choices.includes(answer), id)
      if (correct != null) assert(spots[correct], id)
      if (stopAt) assert(slide && stopAt > 0 && stopAt < 100 && stopAt % 5 === 0, id)
      if (inOrder || wipe) assert(spots.length > 1 && correct == null, id)
      solutions.add(answer ?? correct)
      if (spots) for (const [x, y, label] of spots) assert(x > 0 && x < 600 && y > 0 && y < 336 && label, id)
    }
    assert.equal(solutions.size, attempts, id)
    if (volume.id !== 'coast') assert.match(read('.' + stampPath(id)), /id="charm"/)
  }
}
for (const { id, name, title, hint, action, scene, note } of festivals) {
  assert.match(id, /^[a-z0-9-]+$/)
  assert(name && title && hint && action && note.trim().split('\n').length === 2, id)
  assert(landscapes.has(scene), name)
  const svg = read('.' + stampPath(id))
  assert.match(svg, /width="252" height="222"/)
  assert.doesNotMatch(svg, /<image|<script|(?:href="|url\()[^#]/, '节日邮票需可独立绘制')
  const card = { ...sample, scene, stamp: 'fest-' + id, note }
  assert.deepEqual(decodeCard(encodeCard(card)), card)
}

// Check the Beijing boundary, regular vs leap months and coincident holidays.
const midnight = Date.parse('2026-12-30T16:00:00Z')
assert.equal(untilMidnight(midnight - 1), 1)
assert.equal(untilMidnight(midnight), 86400000)
assert.deepEqual(festivalsOn(midnight - 1), ['christmas'])
assert.deepEqual(festivalsOn(midnight), ['newyear'])
for (const [date, ...expected] of [
  ['2022-01-10', 'laba'], ['2022-12-30', 'laba', 'christmas'],
  ['2027-01-02', 'newyear'], ['2027-01-03'], ['2027-01-15', 'laba'],
  ['2027-01-30', 'xiaonian'], ['2027-01-31', 'xiaonian'], ['2027-02-04', 'lichun'], ['2027-02-05', 'spring'],
  ['2027-02-06', 'spring'], ['2027-02-11', 'spring'], ['2027-02-12'], ['2027-02-20', 'lantern'],
  ['2027-02-14', 'valentine'], ['2027-03-01', 'seal'], ['2027-03-08', 'women'], ['2027-03-09', 'longtaitou'],
  ['2027-03-12', 'tree'], ['2027-04-01', 'april'], ['2027-04-05', 'qingming'], ['2027-04-09', 'shangsi'],
  ['2027-04-22', 'earth'], ['2027-04-23', 'books'], ['2027-05-01', 'labor'], ['2027-05-04', 'youth'],
  ['2027-05-09', 'mother'], ['2027-05-18', 'museum'], ['2027-06-01', 'kids'], ['2027-06-08', 'ocean'],
  ['2027-06-09', 'dragon'], ['2027-06-20', 'father'], ['2027-06-21', 'summer'], ['2027-07-30', 'friendship'],
  ['2027-08-08', 'qixi', 'cat', 'liqiu'], ['2027-08-16', 'zhongyuan'], ['2027-09-10', 'teacher'],
  ['2027-09-15', 'moon'], ['2027-10-07', 'national'], ['2027-10-08', 'chongyang', 'hanlu'], ['2027-10-09', 'post'],
  ['2027-10-24', 'code'], ['2027-10-31', 'halloween'], ['2027-11-25', 'thanks'], ['2027-12-22', 'winter'],
  ['2027-12-24', 'christmas', 'eve'], ['2027-12-25', 'christmas'],
  ['2028-05-28', 'dragon'], ['2028-06-27'], ['2031-10-01', 'moon', 'national'], ['2033-06-01', 'dragon', 'kids']
]) assert.deepEqual(festivalsOn(Date.parse(date + 'T00:00:00+08:00')), expected, date)
assert.equal(nextDates(Date.parse('2023-01-01')).get('laba'), '2024-01-18')
assert.equal(nextDates(midnight).get('newyear'), '今天')
assert.equal(calendarYear(Date.parse('2026-12-22T15:59:59Z')), 2026)
assert.equal(calendarYear(Date.parse('2026-12-22T16:00:00Z')), 2027)
assert.equal(calendarYear(Date.parse('2100-12-31')), 2100)
assert.equal(solarDates(2101).size, 0)
assert.deepEqual([...solarDates(2027).values()], [105,120,204,219,306,321,405,420,506,521,606,621,
  707,723,808,823,908,923,1008,1023,1107,1122,1207,1222])
const typical = Object.fromEntries(album.map(id => [id, 1]))
Object.assign(typical, { newyear: 3, spring: 7, national: 7, christmas: 7, xiaonian: 2 })
for (let year = 2020; year <= 2100; year++) {
  const terms = solarDates(year)
  assert.equal(terms.size, 24)
  for (const [id, md] of terms) {
    const month = Math.floor(md / 100)
    const start = Date.UTC(year, month - 1, md % 100) - 8 * 3600000
    assert(!festivalsOn(start - 1).includes(id))
    assert(festivalsOn(start).includes(id))
    assert.equal(nextDates(start).get(id), '今天')
    assert(!festivalsOn(start + 86400000).includes(id))
  }
  const count = Object.fromEntries(album.map(id => [id, 0]))
  for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += 86400000) {
    const today = festivalsOn(t)
    assert(today.length <= 3 && new Set(today).size === today.length)
    for (const id of today) count[id]++
  }
  const double = [2022, 2041, 2060, 2068, 2079, 2098]
  const laba = double.includes(year) ? 2 : double.includes(year - 1) ? 0 : 1
  assert.deepEqual(count, { ...typical, laba }, String(year))
}

for (const note of [sample.note, ...scenes.flatMap(p => p.notes), ...fish.map(f => f.note)]) {
  const card = { ...sample, note }
  const hash = encodeCard(card)
  assert.match(hash, /^#v1\.[\w-]+$/)
  assert.deepEqual(decodeCard(hash), card)
}
for (const patch of [{ note: ' ' }, { note: '海'.repeat(limits.note + 1) }, { to: 1 }, { date: '2025-02-29' }]) {
  assert.equal(decodeCard(encodeCard({ ...sample, ...patch })), null)
}
for (const invalid of ['', '#v1.eA', '#v1.?!', '#other']) assert.equal(decodeCard(invalid), null)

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
  assert.equal(invitations.get(path), post.url, `明信片入口有误 ${path}`)
  assert.equal(enclosures.get(post.url), post.title, `无法附上文章 ${path}`)
  if (post.pdf) {
    const pdf = readFileSync(post.url.slice(1) + post.pdf)
    assert(pdf.subarray(0, 1024).includes('%PDF-') && pdf.subarray(-2048).includes('%%EOF'), post.pdf)
    assert(links.get(path).includes(new URL(encodeURIComponent(post.pdf), site.url + path).pathname))
  }
}
console.log(`检查通过。${paths.length} 个页面，${posts.length} 篇文章，${checked} 个站内引用，${posts.filter(p => p.pdf).length} 个 PDF。`)
