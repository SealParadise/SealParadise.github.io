import { parse } from 'yaml'
import { esc, read } from './content.mjs'
import { icon } from './layout.mjs'

export const festivals = parse(read('content/festivals.yml'))
export const stampPath = id => '/assets/art/festivals/' + id + '.svg'

function souvenir({ id, name, title, hint, action, note }) {
  return `<button type="button" data-festival="${esc(id)}" data-title="${esc(title)}" data-hint="${esc(hint)}" data-action="${esc(action)}" data-note="${esc(note)}">
        <span class="stamp-edge"><img loading="lazy" width="252" height="222" alt="" src="${esc(stampPath(id))}">${icon('check')}</span>
        <span>${esc(name)}</span>
      </button>`
}

export function festivalDialog() {
  return `<dialog id="festivals" aria-labelledby="festival-title">
    <div class="festival-paper">
      <button class="icon-button festival-close" data-close aria-label="收起漂流瓶">${icon('close')}</button>
      <section class="festival-game" hidden>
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
          <button type="button" class="open-album">${icon('stamp')}节日邮册 <span></span></button>
          <button type="button" data-step="1" aria-label="下一个节日">${icon('right')}</button>
        </nav>
      </section>
      <section class="festival-album" hidden>
        <h2 id="album-title" tabindex="-1">海风岬的节日邮册</h2>
        <p>点一枚邮票，就能回到那天的海边。</p>
        <div class="album-grid">${festivals.map(souvenir).join('\n        ')}</div>
        <p class="album-status" role="status"></p>
        <button type="button" class="save-album" hidden>${icon('download')}保存整版纪念邮票</button>
      </section>
    </div>
  </dialog>`
}
