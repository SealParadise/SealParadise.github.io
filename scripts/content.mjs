import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { hash } from 'node:crypto'
import { parse } from 'yaml'
import { parseFragment, serialize } from 'parse5'
import { elements, attribute as attr, textOf, indexProse, wrapTable } from './html.mjs'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/common'
import { imageSize } from 'image-size'

export const read = name => readFileSync(name, 'utf8')
export const site = parse(read('content/site.yml'))
export const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
export const slug = name => name.trim().replace(/\s+/g, '-')
export const taxonomy = (type, name) => `/${type}/${slug(name)}/`
export const coverPath = name => `/assets/art/${name || 'lighthouse'}.webp`
export const absolute = path => new URL(path, site.url).href
const md = new MarkdownIt({ typographer: false, linkify: false })

// Only explicitly marked photographs may be resized. PNG diagrams stay
// pixel-for-pixel lossless. Identical images share a single cache key.
export function figureVariant(file, bytes, photo) {
  if (bytes.length < 65536) return
  let width
  if (photo && /\.jpe?g$/i.test(file)) {
    const size = imageSize(bytes)
    if (size.width <= 1280 || size.orientation > 1) return
    width = 1280
  } else if (!/\.png$/i.test(file) || bytes[24] > 8 || bytes.includes('acTL')) return
  const id = hash('sha256', bytes).slice(0, 12)
  return { src: '/assets/figures/' + id + (width ? '-' + width : '') + '.webp', width }
}

// The legacy articles include HTML tables, inline formatting and stable heading IDs.
// Keep them intact. Newly written posts go through Markdown by default.
function renderBody(source, post) {
  const root = parseFragment(post.format === 'html' ? source : md.render(source))
  const headings = []
  const used = new Set([post.headingId])
  const levels = [1]
  let section = post.heading
  let counter = 0

  for (const node of [...elements(root)]) {
    const tag = node.tagName
    if (tag === 'img') {
      const src = attr(node, 'src')
      const url = new URL(src, absolute(post.url))
      if (url.origin !== site.url) throw Error('图片需保存到本站：' + src)
      const file = decodeURIComponent(url.pathname.slice(1))
      const bytes = readFileSync(file)
      const { width, height } = imageSize(bytes)
      const altFile = figureVariant(file, bytes, attr(node, 'data-photo') !== undefined)?.src
      if (!attr(node, 'srcset') && altFile && existsSync('.' + altFile)) attr(node, 'srcset', altFile + ' 1x')
      const alt = attr(node, 'alt') ?? (section + ' · 图 ' + ++counter)
      const values = { width, height, alt, loading: 'lazy', decoding: 'async' }
      for (const [key, value] of Object.entries(values)) attr(node, key, value)
      if (width < 40 && height < 40) attr(node, 'class', 'inline-image')
      else if (post.format === 'html') node.attrs = node.attrs.filter(a => a.name !== 'title')
    } else if (/^h[1-6]$/.test(tag)) {
      if (tag === 'h1') node.tagName = node.nodeName = 'h2'
      const title = textOf(node).trim()
      const base = attr(node, 'id') || slug(title) || 'section'
      let id = base, index = 1
      while (used.has(id)) id = base + '-' + index++
      used.add(id)
      attr(node, 'id', id)
      // Rectify skipped outline levels for screen readers without changing old anchors.
      const level = Number(node.tagName[1])
      while (levels.at(-1) >= level) levels.pop()
      levels.push(level)
      if (levels.length !== level) attr(node, 'aria-level', levels.length)
      if (title) section = title
      if (title) headings.push({ title, id, level: levels.length })
    } else if (tag === 'a' && /^https?:/.test(attr(node, 'href'))) {
      attr(node, 'rel', 'noopener noreferrer')
      attr(node, 'target', '_blank')
    } else if (tag === 'code' && node.parentNode.tagName === 'pre') {
      // Highlight at build time, without a browser dependency.
      const lang = attr(node, 'class')?.match(/language-([^ ]+)/)?.[1] || attr(node.parentNode, 'data-language')
      if (lang && hljs.getLanguage(lang)) {
        const highlighted = hljs.highlight(textOf(node), {language: lang}).value
        node.childNodes = parseFragment(highlighted).childNodes
        for (const child of node.childNodes) child.parentNode = node
      }
    } else if (tag === 'table') {
      wrapTable(node)
    }
  }
  const depth = headings.filter(h => h.level === 2).length > 1 ? 2 : 3
  return {
    html: serialize(root), ...indexProse(root),
    headings: headings.filter(h => h.level <= depth)
  }
}

function parsePost(file) {
  const match = /^(\d{4}-\d\d-\d\d)-([\p{L}\p{N}_-]+)\.md$/u.exec(file)
  if (!match) throw Error(`文章文件名需要形如 2026-10-01-my-post.md：${file}`)
  const [, day, id] = match
  const raw = read(`content/posts/${file}`).replaceAll('\r\n', '\n')
  const parts = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw)
  if (!parts) throw Error(`缺少文章头部：${file}`)
  const data = parse(parts[1])
  if (data.draft) return null
  const { title, category, tags = [], date = day, updated = date, pdf } = data
  if (!title || !category || !Array.isArray(tags) || [category, ...tags].some(
    name => typeof name !== 'string' || !/^[\p{L}\p{N} _+-]+$/u.test(name) || !name.trim()
  )) throw Error(`标题、分类或标签无效：${file}`)
  if (!date.startsWith(day) || [date, updated].some(d => !Number.isFinite(Date.parse(d)))) {
    throw Error(`日期与文件名不符或格式错误：${file}`)
  }
  const url = `/${day.replaceAll('-', '/')}/${id}/`
  const cover = coverPath(data.cover)
  if (!existsSync(cover.slice(1))) throw Error(`封面不存在：${cover}`)
  const focus = data.coverFocus
  if (focus !== undefined && (!Array.isArray(focus) || focus.length !== 2 ||
    !focus.every(n => Number.isFinite(n) && n >= 0 && n <= 100))) {
    throw Error(`coverFocus 需要两个 0 到 100 之间的数字：${file}`)
  }
  if (data.coverWide !== undefined && typeof data.coverWide !== 'boolean') {
    throw Error(`coverWide 应为 true 或 false：${file}`)
  }
  const heading = data.heading || title
  const post = {
    ...data, heading, headingId: data.headingId || heading, date, updated, url, day,
    tags: [...new Set(tags)], year: day.slice(0, 4), month: day.slice(5, 7), cover,
    coverPosition: focus?.map(n => n + '%').join(' ')
  }
  if (pdf) {
    if (!/^[^/\\]+\.pdf$/i.test(pdf)) throw Error(`PDF 文件名有误：${pdf}`)
    const bytes = statSync(url.slice(1) + pdf).size
    post.size = bytes < 1024 ** 2 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 ** 2).toFixed(1)} MB`
  }
  Object.assign(post, renderBody(parts[2].trim(), post))
  post.summary ||= post.text.slice(0, 96) + (post.text.length > 96 ? '…' : '')
  return post
}

export function readPosts() {
  const posts = readdirSync('content/posts').filter(f => f.endsWith('.md')).sort()
    .map(parsePost).filter(Boolean)
  return posts.sort((a, b) => b.day.localeCompare(a.day)
    || Date.parse(b.date) - Date.parse(a.date) || (b.order || 0) - (a.order || 0))
}

export function groupBy(posts, field) {
  const groups = new Map()
  for (const post of posts) {
    for (const key of [post[field]].flat()) {
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(post)
    }
  }
  return groups
}
