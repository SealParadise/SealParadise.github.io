import { parse } from 'yaml'
import { esc, read } from './content.mjs'
import { icon } from './layout.mjs'
import { solarTerms } from '../assets/festival-calendar.js'

export const books = parse(read('content/festivals.yml'))
export const festivals = books.flatMap(book => book.stamps)
export const stampPath = id => '/assets/art/festivals/' + id + '.svg'

export function stampBooks(render, grid) {
  return `<div class="book-picker" role="group" aria-label="选择邮册">
          ${books.map(({ id, name }, i) => `<button type="button" data-book="${id}" aria-pressed="${i === 0}" aria-controls="volume-${id}">${esc(name)}<span></span></button>`).join('\n          ')}
        </div>
        ${books.map(({ id, name, line, stamps }, i) => `<div id="volume-${id}" data-volume="${id}" data-name="${esc(name)}" data-line="${esc(line)}"${id === 'terms' ? ' data-order="' + solarTerms.join(' ') + '"' : ''} class="${grid}"${i ? ' hidden' : ''}>
        ${stamps.map(render).join('\n        ')}
        </div>`).join('\n        ')}`
}

function souvenir({ id, name, title, hint, action, note }) {
  return `<button type="button" data-festival="${esc(id)}" data-title="${esc(title)}" data-hint="${esc(hint)}" data-action="${esc(action)}" data-note="${esc(note)}">
        <span class="stamp-edge"><img loading="lazy" width="252" height="222" alt="" src="${esc(stampPath(id))}">${icon('check')}</span>
        <span class="stamp-name">${esc(name)}</span>
        <span class="stamp-date"></span>
      </button>`
}

export function festivalDialog() {
  // Enough to draw today's bottles. The sixty buttons, notes and images
  // belong to the album, not the initial document.
  const names = Object.fromEntries(books.map(book =>
    [book.id, Object.fromEntries(book.stamps.map(s => [s.id, s.name]))]))
  return `<dialog id="festivals" aria-labelledby="festival-status" data-books="${esc(JSON.stringify(names))}">
    <div class="festival-paper">
      <button class="icon-button festival-close" data-close aria-label="收起漂流瓶">${icon('close')}</button>
      <div class="festival-wait">
        ${icon('stamp')}
        <p id="festival-status" role="status">捞起漂流瓶…</p>
        <a class="btn" hidden>重新打开</a>
      </div>
    </div>
  </dialog>`
}

export function festivalPanel() {
  return `<section class="festival-game" hidden>
        <div class="festival-stage"></div>
        <span class="festival-date"></span>
        <div class="festival-caption">
          <h2 id="festival-title" tabindex="-1"></h2>
          <p class="festival-line" role="status" aria-atomic="true"></p>
          <div class="festival-controls"></div>
          <div class="festival-prize" hidden>
            <button type="button" class="play-again">${icon('refresh')}再玩一次</button>
            <a class="use-stamp" href="/postcards/">${icon('mail')}贴邮票寄信</a>
          </div>
        </div>
        <nav class="festival-nav" aria-label="切换节日">
          <button type="button" data-step="-1" aria-label="上一个节日">${icon('left')}</button>
          <button type="button" class="open-album">${icon('stamp')}<b>节日邮册</b> <span></span></button>
          <button type="button" data-step="1" aria-label="下一个节日">${icon('right')}</button>
        </nav>
      </section>
      <section class="festival-album" hidden>
        <h2 id="album-title" tabindex="-1">海风岬的节日邮册</h2>
        <p class="album-intro">票下是下次靠岸的日期，点邮票就能提前玩。</p>
        ${stampBooks(souvenir, 'album-grid')}
        <button class="turn-stamps" type="button" aria-pressed="false" aria-controls="volume-terms" hidden>${icon('refresh')}<span>翻看邮票背面</span></button>
        <p class="album-status" role="status"></p>
        <div class="album-downloads" hidden>
          <select class="print-year" aria-label="节气年历年份" hidden></select>
          <button type="button" class="save-album" hidden>${icon('download')}保存本册</button>
          <button type="button" class="save-all" hidden>${icon('download')}保存四册合辑</button>
          <button type="button" class="save-year" hidden>${icon('download')}保存节气年历</button>
          <button type="button" class="save-sixty" hidden>${icon('download')}60 枚合辑</button>
        </div>
      </section>`
}
