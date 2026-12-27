import { site, esc, taxonomy } from './content.mjs'
import { icon, external, socials } from './layout.mjs'
import { posted, chips, titleBlock, readableTitle } from './listings.mjs'
import { fishingSource } from './fishing.mjs'

function attachment(post) {
  const href = encodeURIComponent(post.pdf)
  return `<section class="pdf-panel" aria-label="PDF 附件">
    <div class="pdf-header">
      <div class="doc-icon">${icon('file')}</div>
      <div><h2>${esc(post.pdf)}</h2><p>PDF 附件 · ${post.pages ? `${post.pages} 页 · ` : ''}${esc(post.size)}</p></div>
    </div>
    <div class="pdf-actions">
      <button class="btn primary" data-preview="${href}" aria-controls="viewer" aria-expanded="false">${icon('eye')}<span>预览 PDF</span></button>
      <a class="btn" href="${href}" ${external}>${icon('external')}新窗口打开</a>
      <a class="btn" href="${href}" download>${icon('download')}下载</a>
    </div>
    <div id="viewer" hidden></div>
  </section>`
}

function contents(post, full = false) {
  return `<nav class="toc" aria-label="本文目录">
    ${(full ? post.sections : post.headings).map(({ title, id, level }) =>
      `<a${full && level === 3 ? ' class="subheading"' : ''} href="#${encodeURIComponent(id)}">${esc(title)}</a>`).join('')}
  </nav>`
}

function related(post, data) {
  const weight = p => post.tags.reduce((sum, t) => sum + (p.tags.includes(t)
    ? (t === post.category ? .1 : 1 / data.tags.get(t).length * 10) : 0), 0)
  const entries = data.posts.filter(p => p !== post)
    .sort((a, b) => weight(b) - weight(a)).slice(0, 4)
  if (!entries.length) return ''
  return `<section class="side-panel panel related">
    <h2 class="side-title">${icon('book')}更多文章</h2>
    ${entries.map(p => `<a href="${p.url}"><img src="${p.cover}" loading="lazy" width="70" height="53" alt="">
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
        <header>
          <h1 id="${esc(post.headingId)}">${readableTitle(post, post.heading)}</h1>
          <div class="byline">${posted(post)}<a class="author" href="/about/"><img alt="" src="${site.avatar}" width="24" height="24">${esc(site.author)}</a></div>
          <div class="chips">${chips(post, true)}</div>
        </header>
        ${hasContents ? `<details class="compact-toc"><summary>文章目录</summary>${contents(post)}</details>` : ''}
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
      ${hasContents ? `<section class="side-panel panel desktop-toc"><h2 class="side-title">${icon('list')}文章目录</h2>${contents(post)}
        ${post.sections.length > post.headings.length ? '<button class="toc-more" data-chapters aria-haspopup="dialog">查看全部小节</button>' : ''}</section>` : ''}
      ${related(post, data)}
    </aside>
  </div>
  ${hasContents ? `<dialog id="chapters" aria-label="全文目录">
    <div class="chapter-title"><h2>全文目录</h2><button class="icon-button" aria-label="关闭目录" data-close>${icon('close')}</button></div>
    ${contents(post, true)}
  </dialog>` : ''}
  <dialog class="lightbox" aria-label="查看大图">
    <button aria-label="关闭大图" class="icon-button" data-close>${icon('close')}</button>
    <img alt="">
  </dialog>`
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
    <img class="friend-art" src="/assets/art/friends.webp" alt="夕阳下相伴的两只海豹" width="1620" height="540">
    <div id="friends-link">${site.friends.map(friend =>
      `<a class="panel friend" href="${esc(friend.url)}" ${external}>
        <img width="76" height="76" src="${esc(friend.avatar)}" alt="">
        <div><h2>${esc(friend.name)}</h2><p>${esc(friend.description)}</p></div>
        <span>拜访一下 ${icon('external')}</span>
      </a>`).join('')}</div>
  </div>`
}

export function notFound() {
  return `<div class="coast lost"><div class="wrap">
    <div><h1>404</h1><p>抱歉，您找的页面不存在。</p>
    <div class="pdf-actions"><a href="/" class="btn primary">返回首页</a><button class="btn" data-search>${icon('search')}搜索文章</button></div></div>
  </div></div>`
}
