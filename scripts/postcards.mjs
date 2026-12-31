import { parse } from 'yaml'
import { encode } from 'uqr'
import { absolute, coverPath, esc, read } from './content.mjs'
import { smallArt } from './covers.mjs'
import { fish } from './fishing.mjs'
import { stars, starPath } from './constellations.mjs'
import { stampBooks, stampPath } from './festivals.mjs'
import { icon } from './layout.mjs'
import { limits } from '../assets/postcard-data.js'

export const scenes = parse(read('content/postcards.yml'))
const art = '/assets/art/postcards/'

// Only the post office needs this illustration. Keep it off the shared icon sheet.
const postbox = `<svg class="icon" aria-hidden="true" viewBox="0 0 38 40">
    <g stroke="#8f392a" stroke-width="1.35">
      <path d="M7 11h24v25H7Z" fill="#e85841"/>
      <path d="M15 6v-1a4 3 0 0 1 8 0v1" fill="#f5ad4c"/>
      <path d="M5 11Q6 4 19 4T33 11v1H5Z" fill="#fc7961"/>
      <path d="M6 35h26v3H6Z" fill="#ae4234"/>
      <rect x="10" y="15" width="18" height="3" rx="1.4" fill="#273e53"/>
      <rect x="12" y="21" width="14" height="10" rx="1.5" fill="#fff6da"/>
      <path d="m13 22 6 5 6-5" stroke="#d76f47"/>
      <path d="M9.5 22v9m1-23 3-1" stroke="#ffb398"/>
    </g>
  </svg>`

function preview({ id }, alt = '') {
  return `<img src="${smallArt(art + id + '.webp')}" fetchpriority="low" width="288" height="125" alt="${esc(alt)}">`
}

function sceneChoice(item) {
  return `<button type="button" data-scene="${esc(item.id)}" data-default-stamp="${esc(item.stamp)}" data-notes="${esc(JSON.stringify(item.notes))}"
      data-alt="${esc(item.alt)}" data-post="${esc(item.post)}" aria-pressed="false">
    ${preview(item)}
    <span>${esc(item.name)}</span>${icon('check')}
  </button>`
}

function regularStamp({ stamp, stampName }) {
  return `<button type="button" class="stamp-choice" data-stamp="${esc(stamp)}" aria-pressed="false" title="${esc(stampName)}">
    <img src="${esc(smallArt(coverPath(stamp), 320))}" loading="lazy" fetchpriority="low" alt="${esc(stampName)}邮票" width="70" height="60">
  </button>`
}

function fishStamp({ id, name, note, post }) {
  return `<button type="button" data-fish="${esc(id)}" data-post="${esc(post)}" data-note="${esc(note)}" aria-pressed="false">
    <img width="120" height="80" loading="lazy" alt="" src="/assets/art/fishing/${id}.webp">
    <span>${esc(name)}</span>
  </button>`
}

function seasonStamp({ id, name, note, scene }) {
  return `<button type="button" data-holiday="${esc(id)}" data-note="${esc(note)}" data-place="${esc(scene)}" aria-pressed="false">
    <img width="252" height="222" loading="lazy" src="${esc(stampPath(id))}" alt="${esc(name)}纪念邮票">
    <span>${esc(name)}</span>
  </button>`
}

function skyStamp({ id, name, note, post }) {
  return `<button type="button" data-sky="${id}" data-note="${esc(note)}" data-post="${esc(post || '')}" aria-pressed="false">
    <img width="252" height="222" loading="lazy" src="${starPath(id)}" alt="${esc(name)}星光邮票">
    <span>${esc(name)}</span>
  </button>`
}

// A printed attachment should still lead back to the article. Only public
// canonical URLs go into these QR codes. Store the side length followed by
// one bit per square so no encoder or network call is needed in the browser.
export function qr(url) {
  const { size, data } = encode(absolute(url), { ecc: 'M', border: 4 })
  const bits = Buffer.alloc(1 + Math.ceil(size * size / 8))
  bits[0] = size
  data.flat().forEach((dark, i) => {
    if (dark) bits[1 + (i >> 3)] |= 1 << (i % 8)
  })
  return bits.toString('base64')
}

function options(categories) {
  return [...categories].map(([group, posts]) => `<optgroup label="${esc(group)}">
    ${posts.map(p => `<option value="${esc(p.url)}">${esc(p.title)}</option>`).join('\n')}
  </optgroup>`).join('\n')
}

function gallery(posts) {
  return `<section class="post-gallery" aria-label="四地明信片">
    <p>开启 JavaScript 就能写明信片，也可以在这里看画、读文章。</p>
    ${scenes.map(item => `<article>
      <a class="full-art" data-art="${item.id}" href="${art}${item.id}.webp" data-painting="${smallArt(art + item.id + '.webp', 1120)}">
        ${preview(item, item.alt)}
      </a>
      <h2>${esc(item.name)}</h2>
      <p>${esc(item.notes[0])}</p>
      <a href="${esc(item.post)}">${icon('book')}${esc(posts.find(p => p.url === item.post)?.title)}${icon('arrow')}</a>
    </article>`).join('\n')}
  </section>`
}

export function postcards({ posts, categories }) {
  return {
    type: 'postcards',
    title: '海豹邮局',
    description: '从海风岬、虎溪谷、奚书馆或观星台寄一张明信片。写几句话，贴一枚邮票，还能捎上一篇博客文章。',
    cover: art + scenes[0].id + '.webp',
    body: `<div class="wrap post-office" data-mode="write">
    <script>
      if (location.hash.startsWith('#v1.')) {
        const office = document.currentScript.parentElement
        office.dataset.mode = 'pending'
        document.addEventListener('DOMContentLoaded', () => {
          if (office.dataset.mode === 'pending') office.dataset.mode = 'write'
        }, { once: true })
      }
    </script>
    <header class="office-head">
      <div>
        <h1 tabindex="-1">海豹邮局<span aria-hidden="true">${postbox}</span></h1>
        <p id="office-note">选一处风景，托小海豹把想念捎给远方的人。</p>
      </div>
      <button type="button" class="sample-link" hidden>${icon('mail')}小海豹的来信${icon('right')}</button>
      <button type="button" class="edit-link" hidden>${icon('left')}<span>返回修改</span></button>
    </header>
    <p id="mail-warning" role="alert" hidden></p>
    <p id="art-warning" role="alert" hidden>插画没能加载完整，请刷新后再保存图片。</p>
    <section class="arrival" aria-label="收到的明信片" hidden>
      <button class="envelope" type="button">
        <span class="envelope-back"></span>
        <img class="peek" width="360" height="157" alt="">
        <span class="envelope-front"></span>
        <span class="flap"></span>
        <span class="wax"><img width="52" height="48" src="/assets/seal.svg" alt=""></span>
        <span class="address"></span>
        <span class="open-tip">轻触拆信 ${icon('arrow')}</span>
      </button>
    </section>
    <form class="postal-desk" autocomplete="off" hidden>
      <div class="print-area">
        <div class="sheet">
          <canvas id="card" width="1600" height="1184" role="img" aria-label="明信片预览" hidden></canvas>
          <canvas id="cancellation" aria-hidden="true" hidden></canvas>
          <a class="attachment" target="_blank" rel="noopener" hidden>${icon('book')}<span></span>${icon('external')}</a>
        </div>
        <div class="landscapes" role="group" aria-label="选择风景">
          ${scenes.map(sceneChoice).join('\n')}
        </div>
      </div>
      <div class="paperwork panel">
        <div class="by-hand">
          <label>写给<input id="recipient" maxlength="${limits.name}" placeholder="远方的你"></label>
          <label>署名<input id="sender" maxlength="${limits.name}" placeholder="小海豹"></label>
        </div>
        <div class="thoughts">
          <div class="field-top"><label for="words">想说的话</label>
            <button type="button" id="suggest">${icon('refresh')}<span>换一句</span></button>
          </div>
          <textarea id="words" rows="3" maxlength="${limits.note}" required aria-describedby="word-count" placeholder="今天，想和谁说说话？"></textarea>
          <span id="word-count"></span>
        </div>
        <div>
          <div class="field-top pick-postage"><span id="stamp-label">贴一枚邮票</span>
            <button type="button" id="choose-season" aria-haspopup="dialog" aria-controls="season-stamps">${icon('stamp')}<span>节日票</span></button>
            <button type="button" id="choose-sky" aria-haspopup="dialog" aria-controls="sky-stamps">${icon('spark')}<span>星光票</span></button>
            <button type="button" id="choose-fish" aria-haspopup="dialog" aria-controls="fish-stamps">${icon('fish')}<span>虎溪鱼票</span></button>
          </div>
          <div class="postage" role="group" aria-labelledby="stamp-label">
            ${scenes.map(regularStamp).join('\n')}
          </div>
        </div>
        <label class="include">捎上一篇文章 <span>可选</span>
          <select id="enclosed">
            <option value="">不附文章</option>
            ${options(categories)}
          </select>
        </label>
        <button type="submit" class="btn primary imprint">${icon('stamp')}盖上邮戳</button>
      </div>
      <div class="outbox" hidden>
        <div class="mail-actions">
          <button type="button" class="btn" id="save-postcard" disabled>${icon('download')}保存图片</button>
          <button type="button" class="btn primary" id="copy-postcard">${icon('link')}复制分享链接</button>
          <button type="button" class="btn primary" id="reply">${icon('pen')}<span>写张回信</span></button>
        </div>
        <p id="link-tip">留言在链接里，拿到链接的人都能读到。请勿填写隐私信息。</p>
        <input type="text" id="share-url" aria-label="手动复制明信片链接" readonly hidden>
        <p id="mail-status" role="status"></p>
      </div>
    </form>
    <dialog id="season-stamps" aria-labelledby="season-title">
      <div>
        <button class="icon-button" type="button" data-close aria-label="收起节日票">${icon('close')}</button>
        <h2 id="season-title">节日纪念邮票</h2>
        <p>玩过节日漂流瓶，就能把那天的海寄给朋友。</p>
        ${stampBooks(seasonStamp, 'catch-list')}
        <a class="btn" href="/?festival" target="_blank" rel="noopener">${icon('stamp')}去捡节日漂流瓶${icon('external')}</a>
      </div>
    </dialog>
    <dialog id="sky-stamps" aria-labelledby="sky-stamp-title">
      <div>
        <button class="icon-button" type="button" data-close aria-label="收起星光票">${icon('close')}</button>
        <h2 id="sky-stamp-title">观星台星光票</h2>
        <p>在山顶点亮一个星座，就能贴上它的邮票。</p>
        <div class="catch-list">${stars.map(skyStamp).join('\n')}</div>
        <a class="btn" href="/observatory/" target="_blank" rel="noopener">${icon('spark')}去观星台连星星${icon('external')}</a>
      </div>
    </dialog>
    <dialog id="fish-stamps" aria-labelledby="fish-title">
      <div>
        <button class="icon-button" type="button" data-close aria-label="收起鱼票">${icon('close')}</button>
        <h2 id="fish-title">虎溪鱼票</h2>
        <p>在虎溪钓到的鱼，都可以贴在明信片上。</p>
        <div class="catch-list">${fish.map(fishStamp).join('\n')}</div>
        <a class="btn" href="/fishing/" target="_blank" rel="noopener">${icon('hook')}去虎溪小钓${icon('external')}</a>
      </div>
    </dialog>
    ${gallery(posts)}
  </div>`
  }
}
