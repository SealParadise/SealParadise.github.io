import { parse } from 'yaml'
import { esc, read } from './content.mjs'
import { camera, icon } from './layout.mjs'
import { places, routes } from './walk.mjs'
import { hats, pose, pups } from './booth-pups.mjs'
import { scenery } from './booth-scenes.mjs'

const copy = parse(read('content/booth.yml'))
const stops = routes[0].slice(1).map(id => places.find(place => place.id === id))
const pair = ['daisy', 'mail']

// The finder, contact strip, avatar crops and PNGs all use the same artwork.
// Keep these SVG definitions in this page only, including on a slow connection.
function negatives() {
  return `<svg width="0" height="0" class="negatives" aria-hidden="true"><defs>
    ${pups(pair[0])}
    ${scenery(places)}
    ${stops.map(({ id }, n) => `<g id="shot-${n}">
      <use class="backdrop" id="station-${n}" href="#view-${id}"/>
      ${pose(n, pair)}
    </g>
    <g id="portrait-${n}">${n === 2
      ? `<use href="#station-${n}"/>${pose(n, pair, true)}`
      : `<use href="#shot-${n}"/>`}</g>
    <g id="print-${n}">
      <use href="#shot-${n}"/>
      <use class="guest" href="#guest-${id}"/>
      ${n === 2 ? '<use href="#set-heart" x="480" y="277"/><use class="little-guest"/>' : ''}
    </g>`).join('')}
  </defs></svg>`
}

function finder() {
  return `<section class="camera" aria-label="相机">
    <div class="camera-back" aria-hidden="true">
      <i></i><span>SealParadise</span><b></b>
    </div>
    <div class="viewfinder">
      <svg role="img" aria-label="小白和斑斑在${stops[0].name}合影" viewBox="0 0 960 570">
        <use href="#shot-0"/>
        <path d="M36 91V35H92M868 35H924V91M36 477V533H92M868 533H924V477" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".92"/>
      </svg>
      <button type="button" data-cycle="white" aria-label="给左边的小白换装"></button>
      <button type="button" data-cycle="grey" aria-label="给右边的斑斑换装"></button>
    </div>
    <div class="camera-route" role="group" aria-label="预览沿途三站">
      ${stops.map((stop, n) => `<button type="button" aria-pressed="${n === 0}" data-frame="${n}">
        <b>0${n+1}</b><span>${stop.name}</span>
      </button>`).join('')}
      <button type="button" data-trip-next title="换条路线" aria-label="换一条拍摄路线">${icon('refresh')}</button>
    </div>
  </section>`
}

function wardrobe(kind, name, initial) {
  return `<fieldset class="accessories" data-pup="${kind}">
    <legend aria-live="polite" aria-atomic="true"><strong>${name}</strong><span>${esc(copy.hats[initial])}</span></legend>
    <div>${Object.entries(copy.hats).map(([id, label]) => {
      const { size } = hats[id]
      const art = size
        ? `<svg viewBox="${-size} ${id === 'wool' ? -176 : -size} ${size*2} ${size*2}" aria-hidden="true"><use href="#hat-${id}"/></svg>`
        : `<svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="20" cy="20" r="13"/><path d="m11 29 18-18"/></svg>`
      return `<button type="button" data-item="${id}" title="${esc(label)}"
        aria-label="${name}，${esc(label)}" aria-pressed="${id === initial}">${art}</button>`
    }).join('')}</div>
  </fieldset>`
}

function strip() {
  return `<dialog id="photos" aria-labelledby="photos-title" aria-describedby="photo-costumes photo-guest">
    <div class="develop">
      <button type="button" class="icon-button" data-close aria-label="收起相纸">${icon('close')}</button>
      <header class="print-head">
        <h2 id="photos-title" data-surprise="${esc(copy.surprise)}">合照洗好啦</h2>
        <p id="photo-costumes" hidden></p>
        <p class="visitor" id="photo-guest" aria-live="polite"></p>
      </header>
      <div class="film" role="group" aria-label="选择一张合照做头像">
        ${stops.map((stop, n) => `<button type="button" data-pick="${n}" aria-pressed="${n === 0}">
          <svg viewBox="0 0 960 570" aria-hidden="true"><use href="#print-${n}"/></svg>
          <span>${stop.name}</span>
        </button>`).join('')}
        <strong>${icon('waves')} SealParadise</strong>
      </div>
      <div class="souvenirs">
        <div class="photo-actions">
          <button type="button" class="btn primary" data-export="strip">${icon('download')}保存相纸</button>
          <button type="button" class="btn" data-copy-photo>${icon('link')}复制合照链接</button>
        </div>
        <input type="text" readonly aria-label="手动复制合照链接" hidden>
        <p role="status"></p>
      </div>
      <section class="portraits">
        <h3>一人一半</h3>
        <p>点合照换头像<span>，选一只小海豹带走</span>。</p>
        <div>${['小白','斑斑'].map((name,i) => `<button type="button" data-export="${i}" aria-label="保存${name}的头像">
          <svg viewBox="${i*480} 70 480 480" aria-hidden="true"><use href="#portrait-0"/></svg>
          <span>${icon('download')}${name}</span>
        </button>`).join('')}</div>
      </section>
      <a class="photo-map" href="/walk/">${icon('compass')}去走这条路${icon('right')}</a>
    </div>
  </dialog>`
}

export function booth() {
  const trips = routes.map(([, ...ids]) => ids)
  const stations = Object.fromEntries(places.map(({ id, name }) => [id, { name, guest: copy.guests[id] }]))
  // A slow connection can paint the default scene before the module has
  // applied a shared route. Reserve its space until deferred scripts run.
  const incoming = `<script>
    if (/^#(via|photo)=/.test(location.hash)) {
      const panel = document.currentScript.parentElement
      panel.style.visibility = 'hidden'
      document.addEventListener('DOMContentLoaded', () => panel.style.removeProperty('visibility'), { once: true })
    }
  </script>`
  return {
    type: 'booth', title: '海风照相亭', cover: '/assets/art/friends.webp',
    description: '给小白和斑斑挑顶帽子，沿海风岬的三站风景拍张合照。把相纸带走，还能裁出一对海豹头像。',
    body: `<div class="wrap studio" data-trips="${esc(JSON.stringify(trips))}" data-stations="${esc(JSON.stringify(stations))}">
      <header class="studio-head">
        <h1>${camera}海风照相亭</h1>
        <p>点点小海豹，换身装扮拍合照。</p>
        <a href="/walk/" class="photo-map btn">${icon('compass')}去散步图选站</a>
      </header>
      ${negatives()}
      <div class="studio-layout">
        ${incoming}
        ${finder()}
        <section class="costumes panel">
          <div class="costume-head"><h2>海豹衣帽间</h2>
            <button type="button" data-mix>${icon('spark')}随机搭配</button>
          </div>
          ${wardrobe('white', '小白', pair[0])}
          ${wardrobe('grey', '斑斑', pair[1])}
          <button type="button" class="shutter" aria-haspopup="dialog">${camera}三站连拍</button>
          <p>只拍画里的小海豹，不用打开摄像头。</p>
        </section>
      </div>
      <noscript><div class="proofs">${stops.map((stop, n) => `<a href="${stop.href}">
        <svg viewBox="0 0 960 570" role="img" aria-label="小白和斑斑在${stop.name}的合影"><use href="#print-${n}"/></svg>
        <strong>${stop.name}</strong>${esc(copy.guests[stop.id])}
      </a>`).join('')}</div></noscript>
      <p class="photo-story">${icon('mail')}<a href="${esc(copy.story)}">上回的两张合影，怎么难倒了海豹邮局？${icon('arrow')}</a></p>
      ${strip()}
    </div>`
  }
}
