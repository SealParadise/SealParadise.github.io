import { esc } from './content.mjs'
import { icon } from './layout.mjs'
import { widths } from './covers.mjs'
import { starDrawing, stars } from './constellations.mjs'

const art = '/assets/art/postcards/stars.webp'
const number = n => String(n + 1).padStart(2, '0')

function dial() {
  const graduations = Array.from({ length: 60 }, (_, i) =>
    `<path transform="rotate(${6 * i} 200 200)" d="M200 10v${i % 5 ? 4 : 10}"/>`).join('')
  const sparks = []
  // A fixed field with a soft arc of distant stars. No random re-rendering.
  for (let i = 0; i < 137; i++) {
    const r = 174 * Math.sqrt((i + .5) / 137)
    const x = Math.round(200 + Math.cos(i * 2.39996) * r)
    const y = Math.round(200 + Math.sin(i * 2.39996) * r)
    sparks.push(`M${x} ${y}h.1`)
  }
  return `<svg class="graticule" aria-hidden="true" viewBox="0 0 400 400" fill="none">
    <g stroke="#e1c08b">
      <circle cx="200" cy="200" r="198" opacity=".77"/>
      <circle cx="200" cy="200" r="190" opacity=".58"/>
      <g opacity=".84">${graduations}</g>
      <path d="M200 3l5 5-5 5-5-5zM200 387l5 5-5 5-5-5zM3 200l5 5 5-5-5-5zM387 200l5 5 5-5-5-5z" fill="#ffe1a6"/>
    </g>
    <g stroke="#f3f9ff" stroke-linecap="round">
      <path d="${sparks.slice(0,108).join('')}" stroke-width="1.5" opacity=".55"/>
      <path d="${sparks.slice(108).join('')}" stroke-width="2.8" opacity=".83"/>
    </g>
    <g stroke="#acd9ff" stroke-width=".8" opacity=".22" stroke-dasharray="3 7">
      <circle cx="200" cy="200" r="88"/>
      <circle cx="200" cy="200" r="157"/>
      <path d="M200 30V370M30 200H370"/>
    </g>
  </svg>`
}

function chart(item, index) {
  return `<li data-chart="${item.id}" data-clue="${esc(item.clue)}" data-hint="${esc(item.hint)}">
    <a class="plate" href="?sky=${item.id}" aria-label="星图 ${number(index)}，${esc(item.clue)}">
      <svg viewBox="0 0 400 400" aria-hidden="true">${starDrawing(item)}</svg>
      <span>${number(index)}</span>
    </a>
    <div class="star-story">
      <h3>${esc(item.name)}</h3>
      <p>${esc(item.note)}</p>
    </div>
  </li>`
}

export function observatory() {
  const first = stars[0]
  return {
    type: 'observatory', title: '观星台', cover: art,
    description: '在海风岬的山顶，点亮小海豹画的八个星座。每个星座都藏着一枚可以寄出的星光邮票。',
    body: `<div class="wrap stargazer">
    <header class="stargazer-head">
      <div><h1>${icon('spark')}观星台</h1>
      <p>山顶的八个星座，都是小海豹自己画的。</p></div>
      <a href="#dawn" class="btn see-dawn" aria-haspopup="dialog">${icon('sun')}等日出</a>
    </header>
    <section class="sky-stage" aria-labelledby="sky-title">
      <div class="sky-meadow">
        <img src="${art}"${widths(art, '(max-width: 760px) min(92vw, 550px), min(92vw, 1110px)')} width="1552" height="675" fetchpriority="high" alt="山巅的观星台亮着灯，系红围巾的小海豹把纸飞机放进了银河。">
        <button class="little-moon" type="button" aria-label="碰一碰月亮，去看日出" aria-haspopup="dialog"></button>
      </div>
      <div class="telescope">
        <div class="lens" role="group" aria-label="望远镜里的星星" aria-describedby="star-tip">
          ${dial()}
          <div class="star-field"></div>
        </div>
        <div class="lens-footer">
          <span data-rest role="status"></span>
          <button type="button" data-autostar>${icon('spark')}帮我连线</button>
          <button type="button" data-replay hidden>${icon('refresh')}再连一次</button>
        </div>
      </div>
      <div class="sky-diary">
        <div class="sky-selector">
          <button type="button" data-change="-1" aria-label="上一幅星图">${icon('left')}</button>
          <span>星图 <b>01</b> / ${number(stars.length - 1)}</span>
          <button type="button" data-change="1" aria-label="下一幅星图">${icon('right')}</button>
        </div>
        <div class="sky-line" aria-live="polite" aria-atomic="true">
          <h2 id="sky-title" tabindex="-1">${esc(first.clue)}</h2>
          <p>${esc(first.hint)}</p>
        </div>
        <p id="star-tip">轻点或划过镜里的亮星，把它们连起来。</p>
        <div class="sky-prize" hidden>
          <a href="/postcards/?scene=stars">${icon('stamp')}寄出星光票</a>
          <button type="button" data-continue>下一幅 ${icon('right')}</button>
        </div>
      </div>
    </section>
    <section class="sky-album" aria-labelledby="album-title">
      <header><h2 id="album-title">我的星图</h2><span data-collected>0 / ${stars.length}</span>
        <button type="button" data-print-sky disabled>${icon('download')}保存星图</button>
      </header>
      <ul>${stars.map(chart).join('\n')}</ul>
      <p class="sky-status" role="status">点亮一幅，就能收下一枚星光邮票。只记在这个浏览器里。</p>
    </section>
    ${morning()}
  </div>`
  }
}

function morning() {
  return `<dialog id="dawn" aria-labelledby="dawn-title" data-wait>
    <div class="dawn-page">
      <button type="button" class="icon-button" data-close aria-label="回到观星台">${icon('close')}</button>
      <canvas width="1200" height="740" role="img" aria-label="海风岬的灯塔、帆船和小海豹"></canvas>
      <div class="dawn-copy">
        <div aria-live="polite" aria-atomic="true">
          <h2 id="dawn-title" tabindex="-1">等日出</h2>
          <p class="dawn-line">小海豹正在铺开野餐毯…</p>
        </div>
        <div class="dawn-controls">
          <label>${icon('moon')}<input type="range" min="0" max="100" value="0" step="1" aria-label="从深夜拖到清晨">${icon('sun')}</label>
          <div class="dawn-actions">
            <button type="button" class="btn primary" data-play>一起看日出</button>
            <button type="button" class="btn" data-listen title="听三阵海浪，约 22 秒">${icon('waves')}<span>听海</span></button>
            <button type="button" class="btn" data-print-dawn>${icon('download')}存下这一刻</button>
          </div>
          <details>
            <summary>送一场日出给朋友 ${icon('mail')}</summary>
            <form>
              <label>收信人<input type="text" name="recipient" placeholder="远方的你" maxlength="12" autocomplete="off"></label>
              <button type="submit">复制链接 ${icon('link')}</button>
            </form>
            <p>名字写在链接里，填个昵称就好。朋友打开后也可以亲手升起太阳。</p>
            <input class="morning-link" type="text" readonly aria-label="手动复制日出链接" hidden>
          </details>
          <p role="status" class="morning-status"></p>
        </div>
      </div>
    </div>
  </dialog>`
}
