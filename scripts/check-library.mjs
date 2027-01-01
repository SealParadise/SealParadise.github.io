import assert from 'node:assert/strict'
import { attribute as attr, elements, textOf } from './html.mjs'
import { guides } from './library.mjs'
import { smallArt } from './covers.mjs'
import { course, lesson, shelves } from './shelves.mjs'
import { esc, read, site } from './content.mjs'
import { markPrefix, parseMark, destination, noteLimit } from '../assets/marks.js'
import { unpack, restore } from '../assets/backup.js'
import { locate, stops } from '../assets/search.js'

export function checkSearch(posts, xml, checkPath) {
  const icons = read('assets/icons.svg')
  for (const [title, href, terms, icon] of stops) {
    assert(title && terms && icons.includes('id="' + icon + '"'), title)
    const url = new URL(href, site.url)
    assert.equal(url.origin, site.url)
    checkPath('搜索直达 · ' + title, url)
  }
  const entries = [...xml.matchAll(/<entry>([\s\S]+?)<\/entry>/g)].map(m => m[1])
  assert.equal(entries.length, posts.length)
  for (const [i, p] of posts.entries()) {
    const entry = entries[i]
    assert(entry.includes('<url>' + p.url + '</url>'))
    assert(entry.includes('<content>' + esc(p.text) + '</content>'))
    assert.equal(entry.includes('<pdf '), !!p.pdf)
    if (p.pdf) assert(entry.includes('<pdf pages="' + (p.pages || '') + '"/>'))
    const topic = lesson(p)
    if (topic.number) assert(entry.includes('<lesson>' + esc(topic.title) + '</lesson>'))
    assert.equal((entry.match(/<section /g) || []).length, p.outline.length)
    let last = -1
    for (const { id, at, title } of p.outline) {
      assert(at > last && p.text.startsWith(title, at), p.url + '#' + id)
      last = at
      assert(entry.includes(`<section id="${esc(id)}" at="${at}" length="${title.length}"/>`))
      checkPath('搜索小节', new URL(p.url + '#' + encodeURIComponent(id), site.url))
    }
  }
  const text = '第一章 风铃 第二章 风铃和贝壳'
  const sections = [{ at: 0, id: 'a', title: '第一章' }, { at: 7, id: 'b', title: '第二章' }]
  const sample = { text, keys: ['散步', '海边', '海边散步', text], sections, summary: '海边散步' }
  assert.deepEqual(locate(sample, ['散步', '海边']), { snippet: sample.summary })
  assert.equal(locate(sample, ['风铃']).section.id, 'a')
  const hit = locate(sample, ['风铃', '贝壳'])
  assert.equal(hit.section.id, 'b')
  assert(hit.snippet.includes('风铃和贝壳'))
  assert(!locate({ ...sample, pdf: true }, ['贝壳']).section)
}

export function courseChecks(posts) {
  const groups = shelves(posts)
  const articles = new Map(posts.map(p => [new URL(p.url, site.url).pathname, p]))
  return function checkCourse(path, nodes) {
    const current = articles.get(path)
    if (!current) return
    const group = groups.get(course(current))
    const list = nodes.find(n => attr(n, 'class')?.split(' ').includes('course-list'))
    if (current.pdf) {
      assert(!nodes.some(n => n.tagName === 'iframe'), '预览之前不能请求 PDF')
      const preview = nodes.find(n => attr(n, 'data-preview'))
      assert.equal(attr(preview, 'data-preview'), encodeURIComponent(current.pdf))
      assert.equal(attr(preview, 'data-pages'), String(current.pages || ''))
      if (!current.text.includes(current.summary)) {
        const intro = nodes.find(n => attr(n, 'class') === 'pdf-intro')
        assert(intro && textOf(intro) === current.summary, path)
      }
    }
    if (group.length === 1) return assert(!list)
    assert(list, '缺少同课连读 ' + path)
    const items = [...elements(list)].filter(n => n.tagName === 'li')
    assert.equal(items.length, group.length)
    for (const [i, post] of group.entries()) {
      const [item, title] = elements(items[i])
      assert.equal(textOf(title), lesson(post).title)
      if (post === current) {
        assert.equal(attr(item, 'aria-current'), 'page')
        assert.notEqual(item.tagName, 'a')
      } else assert.equal(attr(item, 'href'), post.url)
    }
  }
}

export function checkLibrary(nodes, posts) {
  const cards = nodes.filter(n => attr(n, 'data-post'))
  const byPath = new Map(cards.map(n => [attr(n, 'data-post'), n]))
  assert.equal(cards.length, posts.length, '每篇文章在馆藏中只出现一次')
  for (const p of posts) {
    const card = byPath.get(p.url)
    assert(card, '馆藏缺少 ' + p.url)
    const get = name => attr(card, 'data-' + name)
    assert.equal(get('cover'), p.cover)
    assert.equal(get('preview-cover'), smallArt(p.cover, 480))
    assert.equal(get('focus'), p.coverPosition)
    assert.equal(get('date'), p.day)
    assert.equal(get('summary'), p.summary)
    const children = [...elements(card)]
    assert.equal(attr(children.find(n => n.tagName === 'a'), 'href'), p.url)
    assert.equal(textOf(children.find(n => n.tagName === 'span')), p.title)
    const topic = lesson(p)
    if (topic.number) assert.equal(textOf(children.find(n => n.tagName === 'em')), topic.title)
    assert.equal(get('pdf'), p.pdf ? encodeURIComponent(p.pdf) : undefined)
    if (p.pages) assert.equal(Number(get('pages')), p.pages)
    const heading = [...elements(card.parentNode.parentNode)].find(n => n.tagName === 'h2')
    assert.equal(textOf(heading), course(p))
  }
  assert(guides.length && new Set(guides.map(g => g.id)).size === guides.length, '请使用不同的书单编号')
  for (const g of guides) {
    assert.match(g.id, /^[a-z0-9-]+$/)
    assert(g.line && g.title && g.chapters.length, '书单需有书名、引言和文章')
    for (const [lead, url] of g.chapters) assert(lead && byPath.has(url), g.title + ' → ' + url)
  }

  const path = '/a/'
  const mark = { v: 1, time: 1, leaf: 'maple', note: '🌸 <墨点鳟>', page: 0, section: '旅程', heading: '坐船 #1' }
  const read = values => parseMark(JSON.stringify({ ...mark, ...values }))
  assert.deepEqual(read({}), mark)
  for (const changes of [
    { v: 2 }, { leaf: 'constructor' }, { leaf: '__proto__' }, { time: -1 }, { time: 1e16 },
    { page: -3 }, { page: 0.5 }, { page: 5 }, { note: null }, { note: '书'.repeat(noteLimit + 1) },
    { heading: [mark.heading] }, { section: {} }
  ]) assert.equal(read(changes), null)
  for (const broken of ['{', null, '[]', '1', '{}']) assert.equal(parseMark(broken), null)
  assert.equal(destination(path, mark).href, path + '#' + encodeURIComponent(mark.heading))
  const page = read({ page: 7, section: '', heading: '' })
  assert.equal(destination(path, page, '/a/intro.pdf', 7).href, '/a/intro.pdf#page=7')
  assert.equal(destination(path, page, '/a/intro.pdf', 6).href, path)
  assert.equal(destination(path, page).href, path)
  assert.equal(destination(path, mark, '/a/intro.pdf', 10).href, path)

  // Backups are additive and scoped to public paths from this catalogue.
  assert.deepEqual(read({ unrelated: 'ignore' }), mark)
  const catalogue = new Map([[path, { dataset: {} }], ['/b/', { dataset: { pdf: 'b.pdf', pages: '7' } }]])
  const saved = new Map()
  const storage = {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: key => saved.delete(key)
  }
  const inspect = bookmarks => unpack(JSON.stringify({ format: 'seal.library.v1', bookmarks }), catalogue, storage)
  const records = [{ path, mark }, { path: '/b/', mark: page }, { path: 'https://example.org/', mark }]
  const { fresh, skipped } = inspect(records)
  assert.equal(skipped, 1)
  assert.equal(fresh.length, 2)
  assert.throws(() => inspect([records[0], records[0]]))
  assert.throws(() => inspect([{ path, mark: page }]))
  assert.throws(() => inspect([{ path: '/b/', mark: { ...page, page: 8 } }]))
  assert.throws(() => unpack('{}', catalogue, storage))
  assert.throws(() => restore(fresh, { ...storage, setItem(key, value) {
    if (saved.size) throw Error('空间不足')
    saved.set(key, value)
  }}))
  assert.equal(saved.size, 0)
  saved.set(markPrefix + path, '来自另一个标签页')
  assert.equal(restore(fresh, storage), 1)
  assert.equal(saved.get(markPrefix + path), '来自另一个标签页')
  assert.equal(saved.size, 2)
  assert.equal(inspect(records).kept, 2)
  assert.equal(restore(fresh, storage), 0)
}
