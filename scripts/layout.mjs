import { site, absolute, esc, read } from './content.mjs'
import { meadow } from './meadow.mjs'

export function icon(name, extra = '') {
  return `<svg class="icon ${extra}" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#${name}"></use></svg>`
}

// Only the booth and its two invitations need a camera.
export const camera = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/>
  <circle cx="12" cy="13" r="4"/><path d="M18.5 10h.1"/>
</svg>`

export const trainIcon = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
  <rect x="4" y="3" width="16" height="15" rx="4"/>
  <path d="M4 11h16M12 3v8M8 14.5h.5m7 0h.5M8 18l-3 4m11-4 3 4M7 20.5h10"/>
</svg>`

const links = [
  ['/', '首页'], ['/archives/', '归档'], ['/categories/', '分类'],
  ['/tags/', '标签'], ['/friends/', '友链'], ['/about/', '关于']
]

// Run the small preference check before painting, without a blocking request.
const preferences = read('assets/theme.js').trim()
const landscape = read('assets/landscape.js').trim()
// Let these pages paint from the first response. The many short PDF pages
// and listings share cacheable styles.
export const inlineStyles = {
  '/': ['style', 'lighthouse', 'meadow', 'shore'],
  '/friends/': ['style', 'friends'],
  '/booth/': ['style', 'booth'],
  '/train/': ['style', 'train'],
  '/voyage/': ['style', 'voyage'],
  '/voyage/theatre/': ['style', 'theatre'],
  '/postcards/': ['style', 'postcards', 'festival-books'],
  reading: ['style', 'article', 'reading']
}
// Leave standalone section headings in the source, out of each copy sent
// with a page. Keep inline comments, multiline blocks and /*! notices */.
function embed(name) {
  return read('assets/' + name + '.css').replace(/^[ \t]*\/\* [^*\n]+ \*\/[ \t]*\r?\n/gm, '').trim()
}
const embedded = new Map(Object.entries(inlineStyles).map(([key, styles]) => [
  key, styles.map(embed).join('\n')
]))

// Only hint at modules imported when the page starts. Keep optional
// actions, such as the paper theatre's PNG download, out of this list.
const modulePreloads = {
  postcards: ['postcard-data', 'postcard-print', 'festival-books'],
  library: ['marks'],
  walk: ['itinerary'],
  train: ['train', 'mist'],
  voyage: ['channel']
}

const nav = active => links.map(([href, label]) =>
  `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('')

export const external = 'target="_blank" rel="noopener noreferrer"'

export function socials() {
  return `<div class="socials">
    <a href="${site.github}" ${external} aria-label="GitHub" title="GitHub">${icon('github')}</a>
    <a href="mailto:${site.email}" aria-label="发送邮件" title="发送邮件">${icon('mail')}</a>
    <a href="/atom.xml" aria-label="订阅 RSS" title="订阅 RSS">${icon('rss')}</a>
  </div>`
}

function header(active, post) {
  return `<a href="#main" class="skip">跳到正文</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="${esc(site.name)} 首页"><img src="/assets/seal.svg" alt="" width="46" height="43">${esc(site.name)}</a>
      <nav id="navigation" aria-label="主导航">${nav(active)}</nav>
      <div class="tools">
        ${post?.headings.length > 1 ? `<button class="icon-button chapter-button" data-chapters aria-label="全文目录" aria-haspopup="dialog" title="全文目录">${icon('list')}</button>` : ''}
        <button class="search-button" data-search aria-keyshortcuts="Meta+k Control+k" aria-haspopup="dialog">${icon('search')}<span>搜索文章</span><kbd>⌘ K</kbd></button>
        <button id="theme" class="icon-button" aria-label="切换深色模式" title="切换深色模式">${icon('moon')}${icon('sun')}</button>
        <button id="menu" class="icon-button" aria-expanded="false" aria-controls="navigation" aria-label="打开导航">${icon('menu')}${icon('close')}</button>
      </div>
    </div>
  </header>`
}

export function hero() {
  return `<div class="coast">
    <div class="wrap">
      <div class="greeting">
        <div class="introduction">
          <h1>你好，我是 <span>${esc(site.author)}<svg aria-hidden="true" viewBox="0 0 120 18" preserveAspectRatio="none"><path d="M3 14C30 4 79 1 116 7M53 14Q84 9 104 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span></h1>
          <p role="status">${esc(site.description)}</p>
        </div>
        <div class="night-message" role="status" aria-atomic="true">
          <div class="night-letter" hidden>
            <span>${icon('mail')}海风岬的回信</span>
            <strong></strong>
            <p></p>
          </div>
          <a href="/observatory/?sky=seal" class="night-stars" hidden aria-label="你那声晚安，变成了海豹座。去观星台连一连" title="去观星台连一连">
            ${constellation()}
            <p>你那声晚安，变成了<em>海豹座</em>。</p>
          </a>
        </div>
        <div class="coast-links">
          ${socials()}
          <a class="fish-invite" href="/fishing/" aria-label="去钓鱼吗？和海豹一起去虎溪小钓">
            ${icon('fish')}去钓鱼吗？${icon('right')}
          </a>
        </div>
      </div>
    </div>
    ${meadow()}
    <div class="festive-tide" hidden></div>
    <div class="lighthouse" data-letters="${esc(JSON.stringify(site.goodnights))}" hidden>
      <div class="night-sky" aria-hidden="true"></div>
      <div class="signal-plane">
        <i class="beam" aria-hidden="true"></i>
        <i class="lamp" aria-hidden="true"></i>
        <i class="boat" aria-hidden="true"></i>
        <i class="reflection" aria-hidden="true"></i>
        <button type="button" class="signal">
          <span class="signal-bubble">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 2Q9 9 15 10Q9 11 8 18Q7 11 1 10Q7 9 8 2ZM16 1Q16.5 4 19 5Q16.5 5.5 16 9Q15.5 5.5 13 5Q15.5 4 16 1Z" fill="currentColor"/></svg>
            <span>点亮灯塔</span>
          </span>
          <span class="signal-ring" aria-hidden="true"></span>
        </button>
      </div>
      <button type="button" class="signal-close" aria-label="收起晚安，回到首页问候" hidden>${icon('close')}收起</button>
    </div>
  </div>`
}

function constellation() {
  return `<svg class="seal-stars" viewBox="0 0 252 143" fill="none" aria-hidden="true">
      <g class="star-lines" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="45 86 54 59 72 36 97 23 127 21 151 30 170 50 178 68 198 57 221 55 214 75 197 91 186 94 171 107"/>
        <polyline points="126 100 109 109 90 112 70 105 64 96 84 92 98 93"/>
        <polyline points="69 103 47 100 29 89 19 72 32 71 46 79 53 87"/>
        <polyline points="30 108 51 114 76 112 105 117 137 110 165 115 196 107 220 113"/>
        <polyline points="67 124 95 130 122 124 145 127 167 124"/>
        <path class="star-face" d="M72 62 77 67 84 65 M122 60 128 63 134 57 M97 75 101 80 106 74 Z M101 80 96 85 88 82 M101 80 108 84 115 80 M74 77 56 74 M74 82 57 84 M127 76 146 70 M128 81 147 81"/>
      </g>
      <g class="star-points"></g>
      <path class="star-heart" d="M214 32C202 24 199 15 207 13C212 12 215 16 215 19C218 13 224 11 228 15C234 21 224 28 214 32Z"/>
    </svg>`
}

// Use the blog's publication time zone for the entire build, including at New Year.
const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Shanghai' }).format()
function footer() {
  return `<footer class="site-footer">
    <div class="wrap footer-inner">
      <span>© 2023–${year} <a href="/about/">${esc(site.author)}</a></span>
      <a href="/" aria-label="回到首页" class="watermark">${icon('waves')}</a>
      <div><a href="/walk/">${icon('compass')}散步图</a><a href="${site.github}" ${external}>GitHub</a><a href="/atom.xml">${icon('rss')}RSS</a></div>
    </div>
  </footer>
  <a href="#top" class="to-top icon-button" aria-label="回到顶部" title="回到顶部" hidden>${icon('up')}</a>
  <dialog id="search" aria-label="搜索文章">
    <div class="search-line">
      ${icon('search')}<input type="search" aria-label="搜索关键词" placeholder="搜索文章、标签或正文…" autocomplete="off" autofocus>
      <button aria-label="关闭搜索" class="icon-button" data-close>${icon('close')}</button>
    </div>
    <p class="search-info" role="status"></p>
    <div class="results"></div>
    <div class="shortcuts"><span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span></div>
  </dialog>`
}

export function page({ url, title, description, body, active, post, cover, type = '', favicon = '/assets/seal.svg' }) {
  const full = title ? `${title} · ${site.name}` : site.name
  const summary = description || site.description
  const canonical = absolute(url)
  const demo = post?.demo ? `
  <link rel="stylesheet" href="${post.url}demo.css">
  <script type="module" src="${post.url}demo.js"></script>` : ''
  const features = url === '/' ? ['lighthouse', 'meadow', 'shore']
    : ['fishing', 'postcards', 'library', 'observatory', 'walk', 'booth', 'voyage', 'theatre', 'missing'].includes(type) ? [type] : []
  const styles = ['style', ...(post ? ['article'] : features)]
  const modules = modulePreloads[type] || []
  const preload = modules.map(name => `\n  <link rel="modulepreload" href="/assets/${name}.js">`).join('')
  // Let the browser find startup modules before long inline styles.
  // With external stylesheets, keep the CSS request first.
  const sheet = embedded.get(post?.headings.length > 1 ? 'reading' : url)
  const css = sheet ? `<style>${sheet}</style>`
    : styles.map(style => `<link rel="stylesheet" href="/assets/${style}.css">`).join('\n  ')
  return `<!doctype html>
<html lang="zh-CN" id="top" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(full)}</title>
  <meta name="description" content="${esc(summary)}">
  <meta name="generator" content="SealParadise">
  <meta name="author" content="${esc(site.author)}">
  <meta name="theme-color" content="#f5f9fc">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta property="og:type" content="${post ? 'article' : 'website'}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(full)}">
  <meta property="og:description" content="${esc(summary)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${absolute(cover || '/assets/art/coast.webp')}">
  ${url === '/404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(canonical)}">`}
  <link rel="icon" type="image/svg+xml" href="${esc(favicon)}">
  <link rel="alternate" type="application/atom+xml" title="${esc(site.name)}" href="/atom.xml">${sheet ? preload : ''}
  <link rel="preload" href="/assets/fonts/nunito-basic.woff2" as="font" type="font/woff2" crossorigin>
  <script>${preferences}</script>${url === '/' || type === 'fishing' ? `\n  <script>${landscape}</script>` : ''}
  ${css}${demo}${sheet ? '' : preload}
  <script src="/assets/site.js" defer></script>
  ${post ? '<script src="/assets/reader.js" defer></script>' : features.map(feature => `<script type="module" src="/assets/${feature}.js"></script>`).join('\n  ')}
</head>
<body class="${type}">
  ${header(active, post)}
  <main id="main">${body}</main>
  ${footer()}
</body>
</html>
`
}
