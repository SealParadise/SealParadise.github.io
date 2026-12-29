import { esc } from './content.mjs'
import { camera, icon } from './layout.mjs'
import { island } from './island.mjs'
import { places } from '../assets/itinerary.js'

export { places }
export const routes = [
  ['早班邮差', 'dawn', 'daisy', 'post'],
  ['借半天闲', 'pond', 'books', 'tide'],
  ['写一封晚安', 'post', 'sky', 'light'],
  ['听潮拾花', 'tide', 'pond', 'daisy'],
  ['山顶的读者', 'books', 'sky', 'dawn'],
  ['寄一颗星星', 'light', 'sky', 'post']
]

export const itinerary = ids => '/walk/#via=' + ids.join('.')

export function* tickets() {
  for (const a of places) {
    for (const b of places) {
      if (a === b) continue
      for (const c of places) if (c !== a && c !== b) yield [a.id, b.id, c.id]
    }
  }
}

function step(place, n) {
  return `<li><a href="${place.href}"><b aria-hidden="true">${n}</b>
    <span><strong>${place.name}</strong><small>${place.hint}</small></span>${icon('right')}</a></li>`
}

export function walk() {
  const [name, ...first] = routes[0]
  return {
    type: 'walk', title: '海风岬散步图', cover: '/assets/art/postcards/cape.webp',
    description: '八个小地方，挑三站，和小海豹沿海风岬散个步。也可以把自己的路线折进一张地图，留给朋友。',
    body: `<div class="wrap coast-walk" data-routes="${esc(JSON.stringify(routes))}">
    <header class="walk-title">
      <div><h1>${icon('compass')}海风岬散步图</h1>
        <p>点地名就能出发。<span>也可以挑三站，画一条自己的小路。</span></p></div>
      <button type="button" class="btn" data-plan>${icon('pen')}自己选三站</button>
    </header>
    <div class="walk-layout">
      <div class="chart">
        ${island(places)}
        <button type="button" data-spin aria-label="转动罗盘，换一条路线" title="转一转罗盘，换条路"></button>
        <a class="embark" href="/voyage/" aria-label="登船，和小白开着海风号去送信"><span>登船</span></a>
      </div>
      <div class="route-edit" hidden>
        <h2>画一条小路</h2>
        <ol aria-label="已选路线">${['从哪里出发', '中途去哪儿', '最后到哪里'].map((prompt, i) =>
          `<li><b>${i + 1}</b><span>${prompt}</span><button type="button" hidden>${icon('close')}</button></li>`).join('')}</ol>
        <p role="status"></p>
        <div><button type="button" data-cancel>取消</button>
        <button type="button" class="btn primary" data-done>画好了${icon('check')}</button></div>
      </div>
      <section class="walk-ticket" aria-labelledby="route-name">
        <div class="ticket-head">
          <div><p class="route-owner">小海豹带路</p><h2 id="route-name" aria-live="polite">${name}</h2></div>
          <button type="button" data-route>${icon('refresh')}换条路</button>
        </div>
        <ol class="directions">${first.map((id, n) => step(places.find(p => p.id === id), n + 1)).join('')}</ol>
        <div class="walk-print">
          <button type="button" class="btn" data-share>${icon('link')}复制路线</button>
          <button type="button" class="btn primary" data-save>${icon('download')}保存散步图</button>
          <p role="status">地图上的二维码可以带朋友原路走一遍。</p>
        </div>
        <a class="trip-photo" href="/booth/">${camera}沿这三站拍合照${icon('right')}</a>
      </section>
    </div>
    </div>`
  }
}
