import { parse } from 'yaml'
import { esc, read } from './content.mjs'
import { icon, trainIcon } from './layout.mjs'
import { landscapes } from './train-scenes.mjs'
import { captainIcon } from './vessel.mjs'
import { lengthLabel } from './shelves.mjs'

export const stations = parse(read('content/train.yml'))
const line = stations.slice(0, -1)
const number = i => String(i + 1).padStart(2, '0')
const star = `<svg viewBox="0 0 32 32" aria-hidden="true">
  <path d="M16 2 20.2 11 30 12.4 22.8 19.4 24.6 29 16 24.4 7.4 29 9.2 19.4 2 12.4 11.8 11Z"/>
</svg>`

function view({ id, alt }) {
  return `<svg class="rail-view" role="img" aria-label="${esc(alt)}" viewBox="0 0 800 480"><use href="#rail-view-${id}"/></svg>`
}

function note(station, index, posts) {
  const { id, name, title, story, clue, post } = station
  const p = posts.find(item => item.url === post)
  if (!p) throw Error(`请更新「${name}」的旧文链接 ${post}`)
  const edition = index === line.length ? '夜班车' : number(index)
  return `<article class="station-note" data-station="${id}" data-name="${esc(name)}" data-no="${edition}" data-alt="${esc(station.alt)}"${index ? '' : ' data-current'}>
    <div class="ticket-date">
      <a href="/archives/${p.year}/${p.month}/" title="翻看这个月的归档">${icon('calendar-small')}<time datetime="${p.day}">${p.day.replaceAll('-', '.')}</time>${icon('right')}</a>
      <span>${edition} · ${esc(name)}</span>
    </div>
    ${view(station)}
    <h2>${esc(title)}</h2>
    <p>${esc(story)}</p>
    <a class="rail-reading" href="${esc(p.url)}">
      <strong>${icon('book')}<span>${(p.titleParts || [p.title]).map(esc).join('<wbr>')}</span>${icon('right')}</strong>
      <small>${esc(clue)}<span>${lengthLabel(p)}</span></small>
    </a>
  </article>`
}

function carriage() {
  const first = stations[0]
  return `<section class="carriage" aria-label="靠窗座">
    <div class="car-header">
      <button type="button" data-prev aria-label="上一站">${icon('left')}</button>
      <h2 aria-live="polite" aria-atomic="true"><b>01</b><span>${esc(first.name)}</span></h2>
      <button type="button" data-next aria-label="下一站">${icon('right')}</button>
    </div>
    <div class="rail-frame">
      <div class="rail-glass">
        ${view(first)}
        <canvas aria-hidden="true" width="800" height="480"></canvas>
      </div>
    </div>
    <div class="rail-sill" aria-hidden="true"></div>
    <div class="window-bar">
      <span role="status">擦擦车窗，收颗星</span>
      <button type="button" data-fog aria-label="重新哈一口气" title="重新哈一口气" hidden>${icon('refresh')}</button>
      <button type="button" data-wipe>${icon('spark')}帮我擦亮</button>
      <button type="button" data-sketch aria-haspopup="dialog" hidden>${icon('pen')}在雾上画画</button>
    </div>
  </section>`
}

function punches() {
  return `<div class="rail-punches">
    <div class="punch-row" role="group" aria-label="选一站上车">
      ${line.map(({ id, name }, i) => `<button type="button" data-stop="${id}" title="${esc(name)}" aria-label="${number(i)} ${esc(name)}"${i ? '' : ' aria-current="step"'}>
        ${star}<span>${number(i)}</span>
      </button>`).join('')}
    </div>
    <div class="rail-count">
      <span role="status">擦亮六扇窗，等一班特别的车。</span>
      <button type="button" data-night hidden>${icon('moon')}去星海站${icon('right')}</button>
    </div>
  </div>`
}

function sketchbook() {
  return `<dialog id="mist" aria-labelledby="mist-title">
    <div class="mist-book">
      <header><h2 id="mist-title">雾窗留画</h2>
        <button type="button" aria-label="收起雾窗" class="icon-button" data-close>${icon('close')}</button>
      </header>
      <div class="mist-sheet">
        ${view(stations[0])}
        <canvas width="800" height="480" aria-label="雾窗画板，可用指尖画画，或用下方的图案留画。"></canvas>
      </div>
      <div class="mist-panel">
        <div class="mist-tools">
          <div role="group" aria-label="添一笔">
            <button type="button" data-shape="heart">爱心</button>
            <button type="button" data-shape="fish">小鱼</button>
            <button type="button" data-shape="seal">小海豹</button>
          </div>
          <button type="button" data-undo>撤销</button>
          <button type="button" data-erase>重画</button>
        </div>
        <p class="mist-hint" role="status"></p>
        <div class="mist-actions">
          <button type="button" class="btn" data-play>${icon('refresh')}重放</button>
          <button type="button" class="btn" data-save>${icon('download')}存车票</button>
          <button type="button" class="btn primary" data-copy>${icon('link')}复制画笺链接</button>
        </div>
        <input class="mist-url" readonly hidden aria-label="画笺链接">
        <small>有链接就能看画，请别写隐私信息。</small>
      </div>
    </div>
  </dialog>`
}

export function train(posts) {
  return {
    type: 'train', active: '/archives/', title: '海风慢车', cover: '/assets/art/train.webp', favicon: captainIcon,
    description: '坐在小海豹身边，擦开车窗上的雾。从金星坡到合影岬，六站风景，各夹着一篇旧文。还可以在雾上画一幅画，留给朋友。',
    body: `<div class="wrap railway">
    <svg width="0" height="0" class="rail-plates" aria-hidden="true">${landscapes(stations)}</svg>
    <header class="rail-heading">
      <h1>${trainIcon}海风慢车</h1>
      <a class="btn" href="/archives/">${icon('archive')}文章归档</a>
      <p>六个月份，六扇车窗。<span>小白给你留了靠窗的位子。</span></p>
    </header>
    <div class="rail-layout">
      ${carriage()}
      <div class="rail-desk">
        <div class="rail-ticket">
          <div class="rail-label">${trainIcon}海风岬铁道<span>01 A · 靠窗</span></div>
          <div class="rail-stack">${stations.map((s, i) => note(s, i, posts)).join('\n')}</div>
          ${punches()}
        </div>
        <div class="rail-actions">
          <button type="button" class="btn" data-save>${icon('download')}保存车票</button>
          <button type="button" class="btn primary" data-forward><span>下一站</span>${icon('arrow')}</button>
        </div>
        <p class="rail-result" role="status"></p>
      </div>
    </div>
    ${sketchbook()}
  </div>
  <script type="module">
    import('/assets/train.js').catch(() => document.querySelector('.railway').classList.add('no-js'))
  </script>`
  }
}
