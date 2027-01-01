import { parse } from 'yaml'
import { coverPath, esc, read } from './content.mjs'
import { icon } from './layout.mjs'
import { smallArt, widths } from './covers.mjs'
import { lesson, lengthLabel } from './shelves.mjs'
import { fish } from './fishing.mjs'

export const guides = parse(read('content/library.yml'))
const painting = '/assets/art/postcards/library.webp'

function guideBooks(posts) {
  const index = new Map(posts.map(p => [p.url, p]))
  const volumes = guides.map(({ id, title, cover, color }) =>
    `<a href="#walk-${id}" class="volume ${color}" aria-label="翻开书单，${esc(title)}">
      <span class="binding">
        <img src="${esc(smallArt(coverPath(cover)))}" width="192" height="128" alt="" loading="lazy">
        <strong>${esc(title)}</strong>
        <span class="gilt" aria-hidden="true">${icon('waves')}</span>
      </span>
    </a>`).join('')
  const pages = guides.map(({ id, title, color, line, chapters }) =>
    `<article id="walk-${id}" class="guide-page ${color}" aria-labelledby="title-${id}">
      <div class="guide-intro"><h2 id="title-${id}">${esc(title)}</h2><p>${esc(line)}</p></div>
      <ol>${chapters.map(([lead, path], n) => {
        const p = index.get(path)
        if (!p) throw Error(`请更新书单「${title}」的文章链接 ${path}`)
        return `<li><a href="${esc(path)}"><span class="guide-num" aria-hidden="true">0${n + 1}</span>
          <span><strong>${esc(lead)}</strong><small>${esc(p.title)} · ${lengthLabel(p)}</small></span>
          ${icon('right')}</a></li>`
      }).join('')}</ol>
    </article>`).join('\n')
  return `<section id="guides" aria-label="小海豹的书单" class="library-room">
    <nav aria-label="选择书单" class="volumes">${volumes}</nav>
    <div class="guide-pages">${pages}</div>
  </section>`
}

function catalogueTitle(post) {
  const { title, number } = lesson(post)
  return `<div><span>${esc(post.title)}</span>${number ? `<em>${esc(title)}</em>` : ''}</div>`
}

function catalogue(posts, courses) {
  return `<section class="library-room" id="catalog" aria-label="全部馆藏">
    <div class="catalog-tools">
      <label>${icon('search')}<input type="search" aria-label="查找馆藏" placeholder="输入课程、标题或关键词" autocomplete="off"></label>
      <select aria-label="按篇幅筛选">
        <option value="all">全部篇幅</option>
        <option value="web">网页正文</option>
        <option value="short">10 页以内的 PDF</option>
        <option value="pdf">所有 PDF</option>
      </select>
      <p role="status">${courses.size} 个主题 · ${posts.length} 篇文章</p>
    </div>
    <div class="catalog-list">${[...courses].map(([label, group]) =>
      `<section class="catalog-group panel"><h2>${icon('book')}<span>${esc(label)}</span></h2>
        <ul>${group.map(p => `<li data-post="${esc(p.url)}" data-cover="${esc(p.cover)}"
            data-preview-cover="${esc(smallArt(p.cover, 480))}"${p.coverPosition ? ` data-focus="${p.coverPosition}"` : ''}
            data-summary="${esc(p.summary)}" data-category="${esc(p.category)}" data-date="${p.day}"${p.pdf
            ? ` data-pdf="${encodeURIComponent(p.pdf)}" data-pages="${p.pages || ''}" data-size="${esc(p.size)}"` : ''}>
          <a href="${esc(p.url)}">${catalogueTitle(p)}<small>${lengthLabel(p)}</small></a>
          <button type="button" class="icon-button" data-card aria-label="查看《${esc(p.title)}》借书卡" title="看借书卡" aria-haspopup="dialog">${icon('postcard')}</button>
        </li>`).join('')}</ul></section>`).join('')}
    </div>
    <p class="empty-catalog" hidden>这排书架上没找到，换个词试试。</p>
  </section>`
}

function shelf() {
  return `<section class="library-room" id="shelf" aria-label="我的书架">
    <div class="empty-shelf panel">
      <svg aria-hidden="true" class="pressed-leaf" viewBox="0 0 80 80"><use href="/assets/leaves.svg#maple"></use></svg>
      <h2>这一层，留给你。</h2>
      <p>读到想停下的地方，在文章标题下或目录里点「夹书签」。</p>
      <a href="#catalog" class="btn">去挑一本 ${icon('right')}</a>
    </div>
    <div class="shelf-intro">
      <p hidden>书签和寄语只保存在当前浏览器。</p>
      <div class="shelf-order" role="group" aria-label="书签排序" hidden>
        <button type="button" aria-pressed="true" data-sort="new">最近夹下</button>
        <button type="button" aria-pressed="false" data-sort="leaf">按花叶</button>
      </div>
      <button type="button" data-backup aria-haspopup="dialog" hidden>${icon('archive')}书签搬家</button>
    </div>
    <ul class="saved-books"></ul>
    <div class="shelf-status" role="status"><span></span> <button type="button" hidden>撤销</button></div>
  </section>`
}

function ticket() {
  return `<dialog id="loan" aria-labelledby="loan-title">
    <div class="loan-paper">
      <button class="icon-button" data-close aria-label="收好借书卡">${icon('close')}</button>
      <div class="loan-head"><strong>奚书馆借书卡</strong><span class="loan-id"></span></div>
      <div class="loan-art"><img width="480" height="320" alt=""><div class="ink-seal" aria-hidden="true">奚书馆<b></b>${icon('waves')}</div></div>
      <div class="loan-copy" aria-live="polite" aria-atomic="true">
        <p class="loan-label"></p>
        <h2 id="loan-title" tabindex="-1"></h2>
        <p class="loan-blurb"></p>
      </div>
      <div class="loan-actions">
        <button type="button" data-another>${icon('refresh')}再抽一本</button>
        <a class="btn primary" data-read>去读这篇 ${icon('arrow')}</a>
      </div>
      <button type="button" data-print>${icon('download')}保存纸书签</button>
      <p class="print-result" role="status"></p>
    </div>
  </dialog>`
}

function fishLetter() {
  const ink = fish.find(f => f.id === 'ink')
  return `<dialog id="found-leaf" aria-labelledby="leaf-letter">
    <article>
      <button type="button" class="icon-button" data-close aria-label="合上借条">${icon('close')}</button>
      <img src="/assets/art/fishing/ink.webp" alt="${esc(ink.alt)}" loading="lazy" width="512" height="340">
      <h2 id="leaf-letter">${esc(ink.name)}的借条</h2>
      <p>管理员先生，</p>
      <p>上次那枚枫叶书签是我借走的。你把书摊在窗边，水里就有了一本倒过来的书。</p>
      <p>今天我读完啦。叶子已经托雨送还，书就留在窗边，好吗？</p>
      <p>虎溪下游的读者 · 墨点鳟</p>
      <div><a href="/fishing/">去虎溪看看它 ${icon('fish')}</a>
        <a class="btn primary" href="${ink.post}">读它借的书 ${icon('right')}</a></div>
    </article>
  </dialog>`
}

export function library({ posts, courses }) {
  return {
    type: 'library', title: '奚书馆', cover: painting,
    description: '小海豹给你留了靠窗的位子。挑一份书单，抽张借书卡，或从上次夹下书签的地方接着读。',
    body: `<div class="wrap stacks">
    <div class="window-seat">
      <div class="desk-copy">
        <div class="desk-name">
          <h1>奚书馆</h1><span aria-hidden="true">阅</span>
        </div>
        <p>雨还没停，靠窗的位子给你留着。</p>
        <div class="desk-actions">
          <button type="button" class="btn primary" data-draw aria-haspopup="dialog">${icon('postcard')}抽张借书卡</button>
          <a href="/postcards/?scene=library">${icon('mail')}寄张明信片</a>
        </div>
      </div>
      <div class="rainy-window">
        <img src="${painting}"${widths(painting, '(max-width: 780px) min(92vw, 628px), min(59vw, 692px)')} alt="窗外落着雨，小海豹枕着摊开的书，绿台灯下压着一片红枫。" width="1552" height="677" fetchpriority="high">
        <button type="button" class="lost-leaf" aria-label="拾起小海豹身边的枫叶" aria-haspopup="dialog">${icon('bookmark')}</button>
      </div>
    </div>
    <nav class="room-links" aria-label="奚书馆">
      <a href="#guides" aria-current="page">${icon('book')}海豹书单</a>
      <a href="#catalog">${icon('list')}全部馆藏</a>
      <a href="#shelf">${icon('bookmark')}我的书架<span data-shelf-count hidden></span></a>
    </nav>
    ${guideBooks(posts)}
    ${catalogue(posts, courses)}
    ${shelf()}
    ${ticket()}
    ${fishLetter()}
  </div>`
  }
}
