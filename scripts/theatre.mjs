import { icon } from './layout.mjs'
import { boatIcon, captainIcon, use } from './vessel.mjs'
import { stage, outset, travel, theatreDefs, preview } from './theatre-art.mjs'

const { card, height, length, band, left, right, top, slack } = stage

// The printed card and the moving preview use the very same two pieces.
// Keep dimensions, slot marks and fitting instructions together on one sheet.
function pattern() {
  const row = (number, y, label) => `<g transform="translate(0 ${y})">
    <circle r="38" cx="38" fill="#1a6575"/>
    <text x="38" y="16" text-anchor="middle" fill="white" font-size="46">${number}</text>
    <text x="104" y="17" font-weight="650" font-size="48">${label}</text>
  </g>`
  return `<svg class="cut-sheet" viewBox="0 0 2600 1740" fill="#1d3f54"
    font-family="PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif" aria-hidden="true">
    <rect width="2600" height="1740" fill="white"/>
    <g transform="translate(50 85)">
      <text x="0" font-size="58" font-weight="700">海风号纸剧场</text>
      <text x="410" font-size="39" fill="#486579">A4 横向 · 单面打印 · 一张纸，两道缝</text>
      <text x="2500" text-anchor="end" font-size="40" font-family="Arial,sans-serif" fill="#27687a">sealparadise.github.io/voyage/</text>
    </g>
    <g transform="translate(50 142)">
      ${use('card')}
      <rect width="${card}" height="${height}" stroke="#153a4c" stroke-width="3" fill="none"/>
      ${[left, right].map(x => `<g transform="translate(${x} ${top - slack})">
        <path d="M0 0v${band+slack*2}" stroke="white" stroke-width="13"/>
        <path d="M0 0v${band+slack*2}M-13 0h26m-26 ${band+slack*2}h26" stroke="#1d3f54" stroke-width="4"/>
      </g>`).join('')}
    </g>
    <g transform="translate(1770 184)" font-size="39">
      ${row(1,0,'裁下卡片和纸条')}
      <text y="88">沿两个深色外框裁下整块。</text>
      <text y="148">只在海面两条竖线处开缝。</text>
      ${row(2,260,'从背面穿进，正面穿回')}
      <text y="346">图案朝上。蓝色一端从左缝穿出，</text>
      <text y="405">经过卡片正面，再从右缝穿到背面。</text>
      <g transform="translate(8 480)" stroke-linejoin="round">
        <path d="M0 66H163L201 9H568L606 66H760" stroke="#4a9ba6" stroke-width="28" fill="none"/>
        <path d="M0 66h54" stroke="#b9422d" stroke-width="28"/>
        <path d="M714 66h46" stroke="#1a5774" stroke-width="28"/>
        <path d="M77 36H166m31 0h378m27 0h92" stroke="#875b32" stroke-width="15"/>
        <path d="M80 36h83m37 0h372m33 0h86" stroke="#ffe1a1" stroke-width="9"/>
        <text y="149" x="383" font-size="35" text-anchor="middle" fill="#476575">从侧面看，纸条的中间一段在卡片上方</text>
      </g>
      ${row(3,738,'向右拉，送小白靠岸')}
      <text y="824">把蓝色端的白线对齐卡片右边。</text>
      <text y="884">往右拉，红色端的白线到左边就停。</text>
      <text y="944">想再玩一次，就往左拉。</text>
    </g>
    <g transform="translate(50 1275)">
      ${use('tab')}
      <rect width="${length}" height="${band}" fill="none" stroke="#153a4c" stroke-width="3"/>
    </g>
    <g transform="translate(50 1699)" font-size="38" fill="#466174">
      <text>纸条两头的箭头和白线要保留。卡片与纸条一起缩放也能玩。</text>
      <path d="M1730-13h500m-500-19V6m500-38V6" fill="none" stroke="#1d3f54" stroke-width="3"/>
      <text x="2275">原大 5 cm</text>
    </g>
  </svg>`
}

function workshop() {
  return `<section class="paper-workshop panel" aria-labelledby="workshop-title">
    <h2 id="workshop-title">把小船带回家</h2>
    <p>一张 A4 纸，两道缝，不用胶水。</p>
    <ol>
      <li>横向单面打印，沿外框裁下卡片和纸条。</li>
      <li>沿海面两条竖线开缝。蓝色一端从背面穿出左缝，再从右缝穿回去。</li>
      <li>试着拉两头的小箭头，让船在纸上来回开。</li>
    </ol>
    <div class="workshop-tools">
      <button type="button" class="btn primary" data-print>打印图纸</button>
      <button type="button" class="btn" data-save>${icon('download')}保存图纸</button>
    </div>
    <p class="workshop-note" role="status">也可以用浏览器的打印功能存成 PDF。</p>
  </section>`
}

export function theatre() {
  return {
    type: 'theatre', title: '海风号纸剧场', cover: '/assets/art/postcards/cape.webp', favicon: captainIcon,
    description: '最后一封信留给领航员。拉动纸条，把小白送回海风岬。也可以用一张 A4 纸，做一艘会开动的海豹邮船。',
    body: `<div class="wrap paper-port">
    ${theatreDefs()}
    <header class="toy-heading">
      <h1>${boatIcon}海风号纸剧场</h1>
      <a class="btn" href="/voyage/">${icon('compass')}回海图</a>
    </header>
    <div class="toy-desk">
      <section class="puppet-show" aria-label="小白的回信" data-start="${outset}" data-travel="${travel}" data-width="${card}">
        <div class="paper-window">${preview()}</div>
        <div class="tab-controls">
          <button type="button" data-shore="0">${icon('left')}返航</button>
          <input type="range" min="0" max="100" step="1" value="0" aria-label="拉动纸条，送小白靠岸">
          <button type="button" data-shore="100">靠岸${icon('right')}</button>
        </div>
        <p role="status" class="toy-letter">
          <span class="pull-tip">船上还有最后一封信。</span>
          <span class="home-note">给领航的你，换我来接你啦。<span>—— 小白</span></span>
        </p>
      </section>
      ${workshop()}
    </div>
    ${pattern()}
  </div>`
  }
}
