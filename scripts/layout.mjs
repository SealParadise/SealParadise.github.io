import { site, absolute, esc } from './content.mjs'

export function icon(name, extra = '') {
  return `<svg class="icon ${extra}" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#${name}"></use></svg>`
}

const links = [
  ['/', '首页'], ['/archives/', '归档'], ['/categories/', '分类'],
  ['/tags/', '标签'], ['/friends/', '友链'], ['/about/', '关于']
]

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
        <h1>你好，我是 <span>${esc(site.author)}<svg aria-hidden="true" viewBox="0 0 120 18" preserveAspectRatio="none"><path d="M3 14C30 4 79 1 116 7M53 14Q84 9 104 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span></h1>
        <p>${esc(site.description)}</p>
        ${socials()}
      </div>
      <a class="fish-invite" href="/fishing/" aria-label="去钓鱼吗？和海豹一起去虎溪小钓">
        ${icon('fish')}去钓鱼吗？${icon('right')}
      </a>
    </div>
  </div>`
}

function footer() {
  return `<footer class="site-footer">
    <div class="wrap footer-inner">
      <span>© 2023–${new Date().getFullYear()} <a href="/about/">${esc(site.author)}</a></span>
      <a href="/" aria-label="回到首页" class="watermark">${icon('waves')}</a>
      <div><a href="${site.github}" ${external}>GitHub</a><a href="/atom.xml">${icon('rss')}RSS</a></div>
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

export function page({ url, title, description, body, active, post, cover, type = '' }) {
  const full = title ? `${title} · ${site.name}` : site.name
  const summary = description || site.description
  const canonical = absolute(url)
  const interactive = ['fishing', 'postcards'].includes(type)
  const style = post ? 'article' : interactive ? type : ''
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
  <link rel="icon" type="image/svg+xml" href="/assets/seal.svg">
  <link rel="alternate" type="application/atom+xml" title="${esc(site.name)}" href="/atom.xml">
  <link rel="preload" href="/assets/fonts/nunito.woff2" as="font" type="font/woff2" crossorigin>
  <script src="/assets/theme.js"></script>
  <link rel="stylesheet" href="/assets/style.css">
  ${style ? `<link rel="stylesheet" href="/assets/${style}.css">` : ''}
  <script src="/assets/site.js" defer></script>
  ${post ? '<script src="/assets/reader.js" defer></script>' : interactive ? `<script type="module" src="/assets/${type}.js"></script>` : ''}
</head>
<body class="${type}">
  ${header(active, post)}
  <main id="main">${body}</main>
  ${footer()}
</body>
</html>
`
}
