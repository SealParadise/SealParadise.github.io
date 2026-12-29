import { parse } from 'yaml'
import { esc, read, site } from './content.mjs'
import { icon } from './layout.mjs'

export const fish = parse(read('content/fishing.yml'))
export const fishingSource = fish[0].post
const art = '/assets/art/fishing/'

function entry({ id, name, alt, note, post }, posts, number) {
  const article = posts.find(p => p.url === post)
  return `<li data-fish="${esc(id)}">
    <button class="specimen" aria-haspopup="dialog" disabled>
      <small>${String(number).padStart(2, '0')}</small>
      <img loading="lazy" src="${art}${esc(id)}.webp" alt="${esc(alt)}" width="512" height="340">
      <span>${esc(name)}</span>
    </button>
    <p>${esc(note)}</p>
    <a class="fish-story" href="${article?.url || '/archives/'}">
      ${icon('book')}<span>${esc(article?.title || '翻翻文章归档')}</span>${icon('arrow')}
    </a>
  </li>`
}

export function fishing(posts) {
  const source = posts.find(p => p.url === fishingSource)
  return {
    title: '虎溪小钓',
    type: 'fishing',
    description: '和海豹去虎溪谷钓鱼。每条鱼都带来一篇旧文，还能把鱼笺带回家。',
    cover: art + 'day.webp',
    body: `<div class="wrap fishery" data-verse="${esc(site.description)}">
    <section class="pond" aria-labelledby="pond-title" data-state="idle">
      <div class="lake">
        <div class="lake-title">
          <h1 id="pond-title">虎溪小钓<span aria-hidden="true">${icon('fish')}</span></h1>
          <p>钓一尾鱼，读一篇旧文。</p>
        </div>
        <canvas id="water" role="img" aria-label="红瓦农舍前，戴草帽的小海豹趴在湖边的木栈桥上。"></canvas>
        <button class="album-button" aria-haspopup="dialog" aria-controls="album" hidden>
          ${icon('book')}鱼笺册 <span data-count>0 / ${fish.length}</span>
        </button>
      </div>
      <div class="pond-controls" inert>
        <div class="pond-status" role="status" aria-atomic="true">
          <strong>挑一处水面抛竿吧</strong><span>等浮漂沉下去，再点一下收竿。</span>
        </div>
        <label class="auto-reel"><input type="checkbox" role="switch">自动收竿</label>
        <button class="cast" aria-keyshortcuts="Space" aria-describedby="controls-hint">
          ${icon('hook')}<span>抛竿</span><kbd aria-hidden="true">空格</kbd>
        </button>
      </div>
    </section>
    <p id="controls-hint" hidden>点水面、按按钮或按空格键抛竿和收竿。开启自动收竿即可轻松垂钓。</p>
    ${source ? `<p class="pond-origin">灵感来自 <a href="${source.url}">《虎溪谷物语》游戏策划书${icon('arrow')}</a></p>` : ''}
    <section id="journal" aria-labelledby="journal-title">
      <h2 id="journal-title">鱼笺册 <span data-count></span></h2>
      <p class="journal-info">开启 JavaScript 就能和海豹一起钓鱼，也可以直接在这里读鱼笺。</p>
      <ol class="specimens">${fish.map((f, i) => entry(f, posts, i + 1)).join('\n')}</ol>
    </section>
    <dialog id="album" aria-labelledby="journal-title">
      <div class="album-inner">
        <button class="icon-button dismiss" data-close aria-label="合上鱼笺册">${icon('close')}</button>
        <button class="btn primary" data-plate hidden>${icon('download')}保存虎溪九鱼图</button>
        <p class="save-info" role="status"></p>
      </div>
    </dialog>
    <dialog id="letter" aria-labelledby="fish-name">
      <div class="letter-inner">
        <button class="icon-button dismiss" data-close aria-label="收起鱼笺">${icon('close')}</button>
        <div class="paper">
          <small class="letter-index"></small>
          <img class="portrait" alt="" width="512" height="340">
          <h2 id="fish-name"></h2>
          <p class="note"></p>
          <div class="postmark"><span>虎溪谷</span><time></time>${icon('waves')}</div>
        </div>
        <div class="enclosure"></div>
        <div class="letter-actions">
          <button class="btn" data-save>${icon('download')}保存鱼笺</button>
          <button class="btn primary" data-again></button>
        </div>
        <a href="/postcards/" class="fish-mail">${icon('postcard')}把这尾鱼贴上明信片${icon('arrow')}</a>
        <p class="save-info" role="status"></p>
      </div>
    </dialog>
  </div>`
  }
}
