import { site, esc, read, taxonomy, groupBy } from './content.mjs'
import { icon, hero, trainIcon } from './layout.mjs'
import { coverImage, coverStyle, smallArt } from './covers.mjs'
import { festivalDialog } from './festivals.mjs'

export const pageSize = 12
export const paged = (base, n) => n === 1 ? base : `${base}page/${n}/`

export function pages(base, n, total) {
  const count = Math.ceil(total / pageSize)
  if (count < 2) return ''
  const numbers = [1, ...Array.from({length: count - 2}, (_, i) => i + 2)
    .filter(i => count <= 7 || Math.abs(n - i) < 2), count]
  const link = (to, label, direction = '') =>
    `<a href="${paged(base, to)}" ${direction} aria-label="第 ${to} 页"${n === to ? ' aria-current="page"' : ''}>${label}</a>`
  return `<nav class="pagination" aria-label="翻页">
    ${n > 1 ? link(n - 1, icon('left'), 'rel="prev"') : ''}
    ${numbers.map((i, idx) => (i - numbers[idx-1] > 1 ? '<span>…</span>' : '') + link(i, i)).join('')}
    ${n < count ? link(n + 1, icon('right'), 'rel="next"') : ''}
  </nav>`
}

export function posted(post) {
  return `<div class="meta">
    <time datetime="${post.day}">${icon('calendar-small')}${post.day}</time>
    <a href="${taxonomy('categories', post.category)}">${icon('folder')}${esc(post.category)}</a>
  </div>`
}

export function chips(post, all = false) {
  return post.tags.filter(t => all || t !== post.category).map(tag =>
    `<a class="chip" href="${taxonomy('tags', tag)}"><span aria-hidden="true">#</span>${esc(tag)}</a>`).join('')
}

// Let Chinese course names and assignment names wrap as units on narrow displays.
export function readableTitle(post, title = post.title) {
  if (post.titleParts?.join('') === title) {
    return post.titleParts.map(part => `<span class="title-part">${esc(part)}</span>`).join('<wbr>')
  }
  const prefix = post.tags.find(t => t.length >= 4 && title.startsWith(t) && t !== title)
  if (!prefix) return esc(title)
  return `<span class="title-part">${esc(prefix)}</span><wbr><span class="title-part">${esc(title.slice(prefix.length))}</span>`
}

const coverLoader = read('assets/feed.js').trim()

function card(post, index) {
  const image = coverImage(post)
  const art = index < 3 ? image : `<template>${image}</template><noscript><img src="${esc(smallArt(post.cover, 320))}" alt="" width="480" height="320"${coverStyle(post)}></noscript>`
  return `<article class="post-card panel">
    <div class="thumb"${post.coverWide ? ' data-wide' : ''}>${art}</div>
    <div class="post-preview">
      ${posted(post)}
      <h2><a href="${post.url}">${readableTitle(post)}</a></h2>
      <p>${esc(post.summary)}</p>
      <div class="chips">${chips(post)}</div>
    </div>
  </article>`
}

function sectionTitle(name, title, href) {
  return `<h2 class="side-title"><a href="${href}">${icon(name)}${title}${icon('right')}</a></h2>`
}

function color(i) {
  return ['sky', 'mint', 'apricot', 'lilac'][i % 4]
}

function categoryRows(categories) {
  return [...categories].map(([name, posts], i) =>
    `<a class="category ${color(i)}" href="${taxonomy('categories', name)}">${icon('folder-fill')}${esc(name)}<span>${posts.length}</span></a>`
  ).join('')
}

function popularTags(tags, categories) {
  const popular = [...tags].filter(([tag]) => !categories.has(tag)).sort((a, b) => b[1].length - a[1].length)
  return popular.slice(0, 10).map(([name]) =>
    `<a class="chip" href="${taxonomy('tags', name)}">${esc(name)}</a>`).join('')
}

function sidebar({ categories, tags, years }, archives = false) {
  return `<aside class="sidebar" aria-label="浏览更多">
    ${archives ? `<section class="panel side-panel">
      ${sectionTitle('calendar', '按时间浏览', '/archives/')}
      ${[...years].map(([year, posts]) => `<div class="year-nav">
        <a href="/archives/${year}/">${year} 年<span>${posts.length} 篇</span></a>
        <div class="months">${[...groupBy(posts, 'month')].map(([month]) =>
          `<a class="chip" href="/archives/${year}/${month}/">${Number(month)} 月</a>`).join('')}</div>
      </div>`).join('')}
    </section>` : ''}
    <section class="panel side-panel">
      ${sectionTitle('folder', '文章分类', '/categories/')}
      <div class="categories">${categoryRows(categories)}</div>
    </section>
    <section class="panel side-panel">
      ${sectionTitle('tags', '热门标签', '/tags/')}
      <div class="tag-cloud">${popularTags(tags, categories)}</div>
    </section>
    <section class="panel side-panel everyday">
      <h2 class="side-title">${icon('waves')}日常</h2>
      <p>${esc(site.daily)}</p>
      <a href="/walk/">跟小海豹散个步 ${icon('arrow')}</a>
    </section>
  </aside>`
}

export function home(posts, n, data) {
  const first = n === 1
  return `${first ? hero() + festivalDialog() : ''}
  <div class="wrap two-columns home-layout${first ? ' with-post' : ''}">${first ? `
    <nav class="shore-visits" aria-label="海边散步">
      <a class="post-invite" href="/postcards/">
        <img src="/assets/art/postcards/cape-small.webp" width="360" height="157" alt="">
        <span><strong>海豹邮局</strong>寄张明信片 ${icon('arrow')}</span>
      </a>
      <div class="shore-stops">
        <a href="/library/">${icon('book')}奚书馆</a>
        <a href="/observatory/">${icon('spark')}观星台</a>
        <a href="/?festival" data-open-album aria-haspopup="dialog">${icon('stamp')}节日邮册</a>
      </div>
    </nav>` : ''}
    <section aria-labelledby="recent" id="indexCard">
      <div class="section-head">
        <${first ? 'h2' : 'h1'} id="recent">${icon('waves')}${first ? '最新文章' : '全部文章'}</${first ? 'h2' : 'h1'}>
        <div class="view-switch" role="group" aria-label="文章布局">
          <button class="icon-button" data-view="list" aria-label="列表视图" title="列表视图" aria-pressed="true">${icon('list')}</button>
          <button class="icon-button" data-view="grid" aria-label="网格视图" title="网格视图" aria-pressed="false">${icon('grid')}</button>
        </div>
      </div>
      <div class="feed" id="articles">${posts.map(card).join('\n')}</div>
      <script>${coverLoader}</script>
      ${pages('/', n, data.posts.length)}
    </section>
    ${sidebar(data)}
  </div>`
}

export function titleBlock(symbol, title, detail = '', action = '') {
  return `<div class="page-title"><h1>${icon(symbol)}${esc(title)}</h1>${detail ? `<p>${esc(detail)}</p>` : ''}${action}</div>`
}

export function listing(posts, base, n, total, title, data) {
  const isArchive = base.startsWith('/archives/')
  const isTag = base.startsWith('/tags/')
  const label = isArchive ? '文章归档' : isTag ? '全部标签' : '全部分类'
  const parent = '/' + base.split('/')[1] + '/'
  const symbol = isArchive ? 'archive' : isTag ? 'tags' : 'folder'
  const pass = base === '/archives/' && n === 1
    ? `<a class="chip" style="margin:-6px 0 -6px auto;min-height:44px;gap:5px" href="/train/" title="坐海风慢车，沿途读六篇旧文">${trainIcon}海风慢车</a>` : ''
  return `<div class="wrap two-columns">
    <section>
      ${base !== parent ? `<a class="back" href="${parent}">${icon('left')}${label}</a>` : ''}
      ${titleBlock(symbol, title, pass ? `${total} 篇` : `共 ${total} 篇文章`, pass)}
      <div class="timeline panel">${[...groupBy(posts, 'year')].map(([year, entries]) =>
        `<h2><a href="/archives/${year}/">${year} 年</a></h2>
        ${entries.map(post => `<div class="row">
          <time datetime="${post.day}">${post.day.slice(5)}</time>
          <a href="${post.url}" class="entry-title">${readableTitle(post)}</a>
          ${icon('right')}
        </div>`).join('')}`).join('')}
      </div>${pages(base, n, total)}
    </section>${sidebar(data, isArchive)}
  </div>`
}

export function topics(data, type) {
  const tags = type === 'tags'
  const groups = [...data[type]].sort((a, b) => tags ? b[1].length - a[1].length : 0)
  const title = tags ? '全部标签' : '文章分类'
  return `<div class="wrap narrow">
    ${titleBlock(tags ? 'tags' : 'folder', title, `${groups.length} 个${tags ? '标签' : '分类'} · ${data.posts.length} 篇文章`)}
    <section class="${tags ? 'all-tags panel' : 'all-categories'}">
      ${groups.map(([key, list], i) => tags
        ? `<a class="label-row" href="${taxonomy(type, key)}">${icon('hash')}${esc(key)}<span>${list.length}</span></a>`
        : `<a class="category-card panel ${color(i)}" href="${taxonomy(type, key)}">
           ${icon('folder-fill')}<h2>${esc(key)}</h2><span>${list.length} 篇文章</span>
           <p>${list.slice(0, 3).map(post => esc(post.title)).join('<br>')}</p>
           ${icon('arrow')}</a>`
      ).join('')}
    </section>
  </div>`
}
