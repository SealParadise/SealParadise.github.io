import { parse } from 'yaml'
import { esc, read } from './content.mjs'
import { icon } from './layout.mjs'
import { lesson } from './shelves.mjs'
import { bridge, definitions, shoals } from './voyage-art.mjs'
import { boatIcon, captainIcon, use } from './vessel.mjs'
import { ends, hint } from '../assets/channel.js'

const motifs = { clock: 'beacon', hat: 'f', leaf: 'i', ice: 'p', coin: 'c', moon: 'w', pine: 'r', photo: 'boat' }
const number = n => String(n + 1).padStart(2, '0')

export const voyages = parse(read('content/voyages.yml')).map(item => {
  const rows = item.chart.split('\n')
  const size = rows.length
  const board = rows.join('')
  const letters = (item.mail || []).map(code => {
    const x = code.charCodeAt(0) - 65, y = Number(code.slice(1)) - 1
    if (/^[A-E][1-5]$/.test(code) && x < size && y < size) return y * size + x
  })
  if (!Object.hasOwn(motifs, item.id) || ![4, 5].includes(size) || rows.some(row => row.length !== size) ||
      !/^[SL│─└┌┐┘.ibwfpcr]+$/.test(board) || board.split('S').length !== 2 || board.split('L').length !== 2 ||
      new Set(letters).size !== letters.length || letters.some(i => ends[board[i]]?.length !== 2) ||
      !hint(board, letters)) throw Error('请检查海风号的航道与信封位置：' + item.name)
  return { ...item, board, letters }
})

function articleLink(url, caption) {
  return `<a href="${url}">${icon('book')}<span>${caption}</span>${icon('right')}</a>`
}

function port({ id, name, board, letters, from, line, note, post }, index, posts) {
  const article = posts.find(p => p.url === post)
  if (!article) throw Error('海风号缺少文章：' + name)
  const topic = lesson(article).title
  const subtitle = topic === article.title ? '' : `<small>${esc(article.title)}</small>`
  const motif = motifs[id]
  // Keep the letters (including the real article links) readable without
  // JavaScript. At sea, the dialog borrows one of these eight paper slips.
  return `<li data-port="${id}" data-chart="${esc(board)}" data-mail="${letters.join(' ')}">
    <button type="button" class="port" data-stamp="${esc(note[0])}" disabled>
      <svg viewBox="-50 -50 100 100" aria-hidden="true">${use(motif, 0, 0, motif === 'boat' ? .53 : 1)}</svg>
      <span>${esc(name)}</span>
    </button>
    <div class="mail-slip">
      <h3><small>${number(index)}</small> ${esc(name)}</h3>
      <p class="outbound">${esc(line)}</p>
      <p class="reply">${esc(note)}</p>
      <p class="sender">—— ${esc(from)}</p>
      ${articleLink(post, esc(topic) + subtitle)}
    </div>
  </li>`
}

function chart() {
  return `<section class="sea-chart" aria-labelledby="port-name">
    <div class="chart-head">
      <button type="button" data-sail="-1" aria-label="上一张海图">${icon('left')}</button>
      <h2 id="port-name" aria-live="polite" aria-atomic="true"><small>01</small><span>${esc(voyages[0].name)}</span></h2>
      <button type="button" data-sail="1" aria-label="下一张海图">${icon('right')}</button>
    </div>
    <div class="chart-edge">
      ${shoals()}
      <div class="waterways" role="group" aria-label="转动航道" aria-describedby="sailing-tip">
        <a class="afloat" href="#letters">
          <svg viewBox="-105 -100 210 200" aria-hidden="true">${use('boat')}</svg>
          <span>海图还在路上，先读回信</span>
        </a>
      </div>
      <svg class="mailboat" aria-hidden="true">
        <path d="" fill="none"/>
        <g><use href="#sea-boat" transform="scale(.48)"/></g>
      </svg>
    </div>
    <div class="chart-tools">
      <button type="button" data-reset>${icon('refresh')}重来</button>
      <p role="status" aria-atomic="true"></p>
      <button type="button" data-help>${icon('spark')}帮我接一格</button>
      <button type="button" data-letter hidden aria-haspopup="dialog">${icon('mail')}看回信</button>
    </div>
  </section>`
}

function letter() {
  return `<dialog id="landfall" aria-labelledby="letter-title">
    <div class="mail-paper">
      <form method="dialog">
        <button class="icon-button" data-close aria-label="收好回信">${icon('close')}</button>
      </form>
      <div class="postmark" aria-hidden="true"><svg></svg><b>海风号</b></div>
      <h2 id="letter-title" tabindex="-1"></h2>
      <div class="opened-letter mail-slip">
        <p class="reply"></p>
        <p class="sender"></p>
        ${articleLink('#letters', '')}
      </div>
      <details class="last-secret">
        <summary>把八封回信的第一个字连起来…</summary>
        <p>${voyages.map(v => `<span>${esc(v.note[0])}</span>`).join('')}</p>
      </details>
      <div class="reply-actions">
        <button type="button" data-again>${icon('refresh')}再开一次</button>
        <button type="button" class="btn primary" data-next>下一航 ${icon('arrow')}</button>
        <a class="btn primary" href="/voyage/theatre/" hidden>拆最后一封 ${icon('mail')}</a>
      </div>
    </div>
  </dialog>`
}

export function voyage(posts) {
  return {
    type: 'voyage', title: '海风号 · 海豹邮船', cover: '/assets/art/postcards/cape.webp', favicon: captainIcon,
    description: '帮小白转动海图上的航道，收齐沿途的信，开船去灯塔。八个港口，八封回信，每封都夹着一篇旧文。',
    body: `<div class="wrap mail-voyage" id="letters">
    ${definitions()}
    <header class="voyage-heading">
      <h1>${boatIcon}海风号</h1>
      <p id="sailing-tip">轻点航道让它转向，帮小白把信送到灯塔。</p>
      <a href="/walk/" class="btn">${icon('compass')}散步图</a>
    </header>
    <div class="navigation-table">
      ${chart()}
      <section class="logbook panel" aria-labelledby="voyage-log">
        ${bridge()}
        <p class="voyage-line">${esc(voyages[0].line)}</p>
        <header><h2 id="voyage-log">航海日志</h2><span class="delivery-count">0 / ${voyages.length}</span></header>
        <ol>${voyages.map((item, i) => port(item, i, posts)).join('\n')}</ol>
        <p class="log-note">点图选港口，盖过章的回信可以重读。<span>邮戳只保存在当前浏览器。</span></p>
        <div class="passage">
          <button type="button" data-invite>${icon('link')}复制海图链接</button>
          <a class="back-chart" href="/voyage/">回海图</a>
          <a href="/voyage/theatre/">${icon('mail')}纸剧场${icon('right')}</a>
        </div>
        <input class="chart-url" type="text" readonly aria-label="手动复制海图链接" hidden>
        <p class="copy-status" role="status"></p>
      </section>
    </div>
    ${letter()}
  </div>`
  }
}
