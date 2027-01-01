import { site, esc, taxonomy } from './content.mjs'
import { camera, icon, external, socials } from './layout.mjs'
import { posted, chips, titleBlock, readableTitle } from './listings.mjs'
import { coverStyle, smallArt } from './covers.mjs'
import { fishingSource } from './fishing.mjs'
import { course, lesson } from './shelves.mjs'

function attachment(post) {
  const href = encodeURIComponent(post.pdf)
  return `<section class="pdf-panel" aria-label="PDF 附件">
    <div class="pdf-header">
      <div class="doc-icon">${icon('file')}</div>
      <div><h2>${esc(post.pdf)}</h2><p>PDF 附件 · ${post.pages ? `${post.pages} 页 · ` : ''}${esc(post.size)}</p></div>
    </div>
    ${post.summary && !post.text.includes(post.summary) ? `<p class="pdf-intro">${esc(post.summary)}</p>` : ''}
    <div class="pdf-actions">
      <button class="btn primary" data-preview="${href}" data-pages="${post.pages || ''}" aria-controls="viewer" aria-expanded="false">${icon('eye')}<span>预览 PDF</span></button>
      <a class="btn" href="${href}" ${external}>${icon('external')}新窗口打开</a>
      <a class="btn" href="${href}" download>${icon('download')}下载</a>
    </div>
    <div id="viewer" hidden></div>
  </section>`
}

const markButton = `<button type="button" class="mark-page" aria-haspopup="dialog" title="在奚书馆夹书签">${icon('bookmark')}<span>夹书签</span></button>`
const lamp = `<button type="button" class="book-lamp" aria-haspopup="dialog" title="看书灯，调整正文的字号、字体和纸色">${icon('lamp')}<span>书灯</span></button>`
// Restore only the requested typesetting, before the first line of text is painted.
const reading = `<script>try {
  const choice = localStorage.getItem('seal.reading')
  if (/^(plain|pine|spring) (normal|larger|big) (system|song)$/.test(choice)) document.currentScript.parentElement.dataset.reading = choice
} catch {}</script>`

function contents(post) {
  return `<nav class="toc" aria-label="本文目录">
    ${post.headings.map(({ title, id }) =>
      `<a href="#${encodeURIComponent(id)}">${esc(title)}</a>`).join('')}
  </nav>`
}

function series(post, posts, title) {
  const position = posts.indexOf(post) + 1
  const items = posts.map(item => {
    const unit = lesson(item)
    const length = item.pdf ? item.pages ? item.pages + ' 页' : 'PDF' : '网页正文'
    const details = [unit.number, length].filter(Boolean).join(' · ')
    const label = `<b>${esc(unit.title)}</b><small>${esc(details)}</small>`
    return item === post
      ? `<li><span aria-current="page">${label}</span></li>`
      : `<li><a href="${esc(item.url)}" title="${esc(item.title)}">${label}</a></li>`
  }).join('')
  return `<details class="panel course-list"${post.headings.length > 1 ? '' : ' open'}>
    <summary>
      <img src="${esc(smallArt(post.cover))}" alt="" width="48" height="50" loading="lazy"${coverStyle(post)}${post.coverWide ? ' data-wide' : ''}>
      <span><small>同课连读 · ${position} / ${posts.length}</small><strong>${esc(title)}</strong></span>
      ${icon('right')}
    </summary>
    <nav aria-label="${esc(title)}系列文章">
      <ol>${items}</ol>
      <a class="all-courses" href="/library/#catalog">${icon('book')}去奚书馆看其他课程${icon('right')}</a>
    </nav>
  </details>`
}

function related(post, data) {
  const title = course(post)
  const seriesPosts = data.courses.get(title)
  if (seriesPosts.length > 1) return series(post, seriesPosts, title)
  const weight = p => post.tags.reduce((sum, t) => sum + (p.tags.includes(t)
    ? (t === post.category ? .1 : 1 / data.tags.get(t).length * 10) : 0), 0)
  const entries = data.posts.filter(p => p !== post)
    .sort((a, b) => weight(b) - weight(a)).slice(0, 4)
  if (!entries.length) return ''
  return `<section class="side-panel panel related">
    <h2 class="side-title">${icon('book')}更多文章</h2>
    ${entries.map(p => `<a href="${p.url}"><img src="${esc(smallArt(p.cover))}" loading="lazy" width="70" height="53" alt=""${coverStyle(p)}>
      <span>${readableTitle(p)}</span></a>`).join('')}
  </section>`
}

function siblings(index, posts) {
  const other = (p, newer) => p
    ? `<a href="${p.url}"><span>${newer ? icon('left') + '上一篇' : '下一篇' + icon('right')}</span>${esc(p.title)}</a>`
    : '<span></span>'
  return `<nav class="siblings" aria-label="前后文章">${other(posts[index-1], true)}${other(posts[index+1], false)}</nav>`
}

export function article(post, index, data) {
  const hasContents = post.headings.length > 1
  return `<div id="progress" aria-hidden="true"></div>
  <div class="wrap two-columns article-layout">
    <div>
      <nav aria-label="面包屑" class="breadcrumbs"><a href="/">首页</a>${icon('right')}
        <a href="${taxonomy('categories', post.category)}">${esc(post.category)}</a>${icon('right')}
        <span>${esc(post.title)}</span>
      </nav>
      <article class="reader panel">
        ${hasContents ? reading : ''}
        <header>
          <h1 id="${esc(post.headingId)}">${readableTitle(post, post.heading)}</h1>
          <div class="byline">${posted(post)}<a class="author" href="/about/"><img alt="" src="${esc(smallArt(site.avatar))}" width="24" height="24">${esc(site.author)}</a>${markButton}</div>
          <div class="chips">${chips(post, true)}</div>
        </header>
        ${hasContents ? `<div class="compact-reading">
          <details class="compact-toc"><summary>文章目录</summary>${contents(post)}</details>${lamp}
        </div>` : ''}
        <div id="articleContent" class="prose">${post.html}</div>
        ${post.url === fishingSource ? `<a class="try-fishing" href="/fishing/">
          ${icon('fish')}和海豹去虎溪钓鱼${icon('arrow')}
        </a>` : ''}${post.pdf ? attachment(post) : ''}
        <div id="reprint-statement" class="attribution">
          <p>作者 <a href="/about/">${esc(site.author)}</a> · 除特别声明外，本文采用 <a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" ${external}>CC BY 4.0</a> 许可协议，转载请注明来源。</p>
          <div class="post-actions">
            <button class="copy-link" data-link>${icon('link')}<span>复制链接</span></button>
            <a class="copy-link" href="/postcards/?post=${post.url}" aria-label="寄张明信片，附上本文">${icon('postcard')}寄张明信片</a>
          </div>
        </div>
      </article>
      ${siblings(index, data.posts)}
    </div>
    <aside class="sidebar reading-sidebar">
      ${hasContents ? `<section class="side-panel panel desktop-toc"><div class="toc-title"><h2 class="side-title">${icon('list')}文章目录</h2>${markButton}</div>${contents(post)}
        <div class="toc-options"><button class="toc-more" data-chapters aria-haspopup="dialog">查看全部小节</button>${lamp}</div></section>` : ''}
      ${related(post, data)}
    </aside>
  </div>
  ${hasContents ? `<dialog id="chapters" data-sample="${esc(site.description)}" aria-label="全文目录">
    <div class="chapter-title"><h2>全文目录</h2>${markButton}${lamp}<button class="icon-button" aria-label="关闭目录" data-close>${icon('close')}</button></div>
    <nav class="toc" aria-label="全部小节"></nav>
    <p class="chapter-note" role="status"></p>
  </dialog>` : ''}
  ${post.html.includes('<img ') ? `<dialog class="lightbox" aria-label="查看大图">
    <button aria-label="关闭大图" class="icon-button" data-close>${icon('close')}</button>
    <img alt="">
  </dialog>` : ''}`
}

function statistics(posts, categories, tags) {
  const months = new Map()
  for (const post of posts) {
    const month = post.day.slice(0, 7)
    months.set(month, (months.get(month) || 0) + 1)
  }
  const bars = (caption, entries) => {
    const max = Math.max(...entries.map(row => row[1]))
    return `<section class="bars"><h3>${caption}</h3>
      ${entries.map(([label, count, url]) => `<a href="${url}"><span>${esc(label)}</span>
        <i aria-hidden="true"><i style="width:${(count / max * 100).toFixed(1)}%"></i></i><b>${count}</b>
      </a>`).join('')}
    </section>`
  }
  const byCount = (groups, type) => [...groups].sort((a, b) => b[1].length - a[1].length)
    .map(([name, items]) => [name, items.length, taxonomy(type, name)])
  return `<section class="panel about-section">
    <h2>文章统计</h2>
    <div class="stats">
      <div>
        ${bars('按发布月份', [...months].slice(0, 12).map(([key, n]) => [key, n, '/archives/' + key.replace('-', '/') + '/']))}
        ${bars('按分类', byCount(categories, 'categories'))}
      </div>
      ${bars('最常用的 10 个标签', byCount(tags, 'tags').slice(0, 10))}
    </div>
  </section>`
}

export function about({ posts, categories, tags }) {
  const counts = [['archives', '文章', posts.length], ['categories', '分类', categories.size], ['tags', '标签', tags.size]]
  return `<div class="wrap narrow about">
    ${titleBlock('waves', '关于我')}
    <div class="panel profile" id="aboutme">
      <div class="id-card"><img class="avatar" alt="${esc(site.author)}" src="${site.avatar}" width="120" height="120">
        <div><h2>${esc(site.author)}</h2><p>${esc(site.status)}</p><p>${esc(site.bio)}</p></div>
        ${socials()}
      </div>
      <blockquote>${esc(site.motto)}<small lang="en">${esc(site.mottoEn)}</small></blockquote>
      <div class="counts">${counts.map(([url, label, n]) => `<a href="/${url}/"><strong>${n}</strong>${label}</a>`).join('')}</div>
      <div class="contact"><a href="mailto:${site.email}">${icon('mail')}${site.email}</a><span>QQ ${site.qq}</span><a href="${site.zhihu}" ${external}>知乎 ${icon('external')}</a></div>
    </div>
    <section class="panel about-section">
      <h2>我的项目</h2>
      ${site.projects.map(item => `<a class="project" href="${item.url}" ${external}>
        ${icon('github')}<div><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p></div>${icon('external')}</a>`).join('')}
    </section>
    ${statistics(posts, categories, tags)}
    <section class="panel about-section">
      <h2>我的技能</h2>
      <div class="skills">${Object.entries(site.skills).map(([item, score]) =>
        `<div><label>${esc(item)}<span>${score}%</span><progress value="${score}" max="100"></progress></label></div>`).join('')}</div>
      <h3>其他技能</h3>
      <div class="chips">${[...tags.keys()].map(tag => `<a class="chip" href="${taxonomy('tags', tag)}">${esc(tag)}</a>`).join('')}</div>
    </section>
  </div>`
}

export function friends() {
  return `<div class="wrap narrow">
    ${titleBlock('link', '友情链接')}
    <a class="photo-invite" href="/booth/">
      <picture>
        <source type="image/avif" srcset="/assets/art/friends.avif 1620w" sizes="min(92vw, 900px)">
        <img class="friend-art" src="/assets/art/friends.webp" alt="夕阳下相伴的两只海豹" width="1620" height="540">
      </picture>
      <span>${camera}拍张合照</span>
      <svg class="nose-heart" aria-hidden="true" viewBox="0 0 40 36">
        <path d="M20 33C14 27 2 20 2 11S14-2 20 7C26-2 38 1 38 11S26 27 20 33Z" fill="#ec6754" stroke="#fff9e8" stroke-width="3"/>
        <path d="M8 11q0-4 4-4" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    </a>
    <div id="friends-link">${site.friends.map(friend =>
      `<a class="panel friend" href="${esc(friend.url)}" ${external}>
        <img width="76" height="76" src="${esc(friend.avatar)}" alt="">
        <div><h2>${esc(friend.name)}</h2><p>${esc(friend.description)}</p></div>
        <span>拜访一下 ${icon('external')}</span>
      </a>`).join('')}</div>
  </div>`
}

export function notFound(posts) {
  const destinations = [
    ['/walk/', 'compass', '沿海边逛逛', '海风岬散步图'],
    ['/library/#catalog', 'book', '按课程找文章', '奚书馆'],
    ['/archives/', 'archive', '按时间找文章', '文章归档']
  ]
  const directory = posts.map(p => [p.url, p.title, p.pdf || ''])
  return `<div class="coast lost"><div class="wrap">
    <div><h1>404</h1><p>没找到这一页。还好，小海豹认路。</p>
    <div class="pdf-actions"><a href="/" class="btn primary">返回首页</a><button class="btn" data-search>${icon('search')}搜索文章</button></div></div>
  </div></div>
  <nav class="wrap signposts" aria-label="海边指路牌" data-directory="${esc(JSON.stringify(directory))}">
    ${destinations.map(([href, symbol, label, place]) => `<a href="${href}" class="panel">
      <span>${icon(symbol)}</span><div><small>${label}</small><strong>${place}</strong></div>${icon('right')}</a>`).join('')}
  </nav>`
}
