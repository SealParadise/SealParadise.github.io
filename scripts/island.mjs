// A small, printable SVG map. The signs are real links even without scripts.
// Coordinates are in the same 800 × 736 chart for screen, paper and keyboard.
import { read } from './content.mjs'
const sheet = read('assets/island.css')
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
function use(name, x, y, scale = 1, angle = 0) {
  let transform = `translate(${x} ${y})`
  if (angle) transform += ` rotate(${angle})`
  if (scale !== 1) transform += ` scale(${scale})`
  return `<use href="#is-${name}" transform="${transform}"/>`
}
const scatter = (name, spots) => spots.map(p => use(name, ...p)).join('')

function definitions() {
  return `<defs>
    <linearGradient id="is-ocean" x1=".2" x2=".35" y2="1">
      <stop stop-color="var(--water-light)"/><stop offset="1" stop-color="var(--water)"/>
    </linearGradient>
    <linearGradient id="is-moor" x2=".25" y2="1">
      <stop stop-color="var(--flax)"/><stop offset="1" stop-color="var(--grass)"/>
    </linearGradient>
    <linearGradient id="is-glass" x2=".86" y2=".3">
      <stop stop-color="#d7f8ef"/><stop offset=".42" stop-color="#7edfd1"/><stop offset="1" stop-color="#3f97a1"/>
    </linearGradient>
    <linearGradient id="is-shine">
      <stop stop-color="#ffe184" stop-opacity="0"/><stop offset="1" stop-color="#ffec99"/>
    </linearGradient>
    <pattern id="is-ripples" width="273" height="237" patternUnits="userSpaceOnUse" stroke="var(--foam)">
      <path d="M27 44h8m7 0h2M88 207h13M186 146h20m7 0h2M212 16h13"/>
      <path stroke-width="2" d="M18 164h15m7 0h2M239 106h19M81 76h7m7 0h2M133 126h12"/>
      <path stroke-width="3" d="M148 54h15m7 0h2M209 196h9M52 120h13m7 0h2"/>
    </pattern>
    <path id="is-land" d="M69 292C46 255 66 221 118 212S164 156 210 127Q257 89 319 111C395 85 429 170 481 166S536 112 622 123C716 128 724 193 698 227C679 263 783 280 744 367Q710 437 631 429C544 420 561 493 484 513C476 574 347 582 325 531C306 484 291 487 258 481Q212 473 193 452C168 441 96 486 69 435Q47 414 72 369Z"/>
    <path id="is-bay" d="M78 548C94 531 136 511 162 523S224 536 212 564C217 591 191 605 146 601Q68 597 68 569Z"/>
    <g id="is-wave" fill="none" stroke="var(--foam)" stroke-width="3" stroke-linecap="round">
      <path d="M-14 1q7 6 14-1 8 7 15 1M-4 10q5 3 11 0"/>
    </g>
    <g id="is-spark"><path d="M0-9Q1-1 7 0 1 1 0 9-1 1-7 0-1-1 0-9Z" fill="var(--glint)"/></g>
    <g id="is-rock" stroke="var(--rock-ink)" stroke-width="2.4">
      <path d="M-15 4-11-5-5-9 6-8 15 2 12 6H-10Z" fill="var(--rock)"/>
      <path d="M-12 1-5-6 0-5" stroke="#fff5ce" opacity=".8" fill="none"/>
    </g>
    <g id="is-pine" stroke="var(--trunk)" stroke-width="2.8" stroke-linejoin="round">
      <ellipse rx="17" ry="4.6" fill="var(--ground)" stroke="none" opacity=".58"/>
      <path d="M0-32V-3" stroke-width="4"/>
      <path d="M0-58-11-34H-7L-16-21H-10L-20-9Q0-4 20-9L10-21H16L7-34H11Z" fill="var(--fir)"/>
      <path d="M-10-11-1-23H-7L0-35H-4L1-48" fill="none" stroke="var(--fir-light)"/>
    </g>
    <g id="is-tree" stroke="var(--trunk)" stroke-width="2.7">
      <ellipse rx="18" ry="5" fill="var(--ground)" stroke="none" opacity=".55"/>
      <path d="M-14-15Q-32-20-19-37C-24-51-9-61 0-56Q16-62 18-43C35-24 19-10 8-14Z" fill="var(--leaf)"/>
      <path d="M-14-33Q-19-45-5-48" stroke="var(--bud)" stroke-width="5" fill="none"/>
      <path d="M0-35V-2M0-18 11-30M0-24-8-33" fill="none"/>
    </g>
    <g id="is-bush">
      <path d="M-19-2Q-24-16-10-10-7-28 8-13 22-15 19-2Z" fill="var(--leaf)" stroke="var(--trunk)" stroke-width="2.2"/>
      <path d="M-12-6h3m7-5h2m5 4h3" stroke="var(--bud)" stroke-width="3"/>
    </g>
    <g id="is-blade" stroke="var(--ground)" stroke-width="3.5">
      <path d="m-5-1-4-5m9 4 1-7m4 9 5-5"/>
    </g>
    <g id="is-flower" stroke="none">
      <path d="M0 2Q-3 10-1 15M-2 12l-6-3" stroke="var(--trunk)" stroke-width="2.5" fill="none"/>
      ${repeat(6, j => `<ellipse rx="3.6" ry="5.6" cy="-5" fill="#fffdf1" transform="rotate(${60*j})"/>`)}
      ${dot(0, 0, 4, '#f9b938')}
    </g>
    <g id="is-gull" stroke="#39586c" stroke-width="2.1" stroke-linejoin="round">
      <path d="M-22-6q15-2 22 6 8-9 21-6Q9-4 0 6-7-3-22-6Z" fill="#fffdf5"/>
    </g>
    <g id="is-star" fill="#ffcf59" stroke="#83502d" stroke-width="1.5">
      <path d="m0-10 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/>
    </g>
    <g id="is-door" stroke="#53443d" stroke-width="2.6">
      <path d="M-10 0v-21q10-13 20 0V0Z" fill="#b06b43"/>
      <path d="M-5-21V-1M3-21V-1" stroke="#d68b53" stroke-width="2"/>
      ${dot(6,-10,1.5,'#ffd376')}
    </g>
    <g id="is-window" stroke="#3a4f5b" stroke-width="2.6">
      <path d="M-8 0v-20H8V0Z" fill="var(--glass)"/>
      <path d="M0-19V0M-8-11H8M-11 1H11"/>
    </g>
    <g id="is-spot">
      <ellipse cy="46" rx="86" ry="14" fill="#254938" opacity=".18"/>
    </g>
    <g id="is-road">
      <path d="M111 318Q130 282 194 272T282 159M194 271Q233 337 313 334T387 324M287 145Q324 241 426 222T625 147M389 340Q434 282 421 223M601 157C549 234 580 266 627 332Q591 440 460 443T382 529M395 318Q322 419 382 519M383 514Q322 484 285 414Q254 374 131 365M440 329Q488 329 539 350T655 325M412 493Q495 473 518 488"/>
    </g>
    <path id="is-course"/>
  </defs>`
}

function sea() {
  // Long, slightly bowed parallels, and small wave crests instead of a texture image.
  return `<rect width="800" height="736" fill="url(#is-ocean)"/>
    <g stroke="var(--foam)" opacity=".23" fill="none" stroke-width="1.25">
      ${repeat(10, i => `<path d="M${-42+i*98}-8q${(4-i)*15} 360 0 760"/>`)}
      ${repeat(9, i => `<path d="M-12 ${14+96*i}q412 ${(4-i)*11} 830 0"/>`)}
    </g>
    <rect width="800" height="736" fill="url(#is-ripples)" opacity=".58"/>
    ${scatter('wave', [[23,41,.65],[45,155,.69],[132,54,.9],[170,89,.6],[31,246,.83],[75,193],[459,41,.65],[535,79,.9],[759,260,.7],[742,117],[764,49,.7],[756,458],[580,510,.82],[706,704,.94],[661,676,.6],[531,639],[426,685,.75],[275,676],[39,657,.8],[227,563,.65],[52,488],[24,403,.8]])}
    ${scatter('spark', [[185,51,1.3],[202,41,.55],[367,49],[486,82,.8],[715,56,.9],[33,322],[29,572,.62],[57,595],[224,685],[506,682,1.25],[559,664,.8],[730,510],[733,530,.7],[604,422,.7],[767,171],[258,531,.8]])}
    ${scatter('rock', [[54,469,1.2],[74,474,.62],[38,465,.63],[290,591,1.1],[269,600,.8],[718,237,1.2],[741,247,.73],[761,238,.5],[557,511,.72],[548,517,.43]])}
    <g stroke="var(--foam)" stroke-width="3" fill="none"><path d="M262 606h31m0-8h22M30 476h36m7 3h10M703 251h19m6 5h30"/></g>
    ${scatter('gull', [[402,68,.99,9],[440,41,.7,-4],[475,86,.49,5],[92,182,.67,-12],[260,648,.75,7],[307,629,.51,8],[746,155,.7,4]])}
    <g transform="translate(496 681) scale(1.15)">
      <path d="M-62-3q12 13 28 1m58 5q20 5 38-4" fill="none" stroke="var(--foam)" stroke-width="3"/>
      <g transform="rotate(-9)" stroke="#355667" stroke-width="2.8">
        <path d="M-27-3H25L15 9H-19Z" fill="#b65f39"/>
        <path d="M-3-5V-54M-4-47Q-26-30-22-12H-4ZM3-43 22-12H3Z" fill="#fff6d5"/>
        <path d="m-3-54 16 4-16 5Z" fill="#ef6250"/>
      </g>
    </g>`
}

function hills() {
  const ground = `
    <g stroke="var(--coast)" stroke-width="2">
      ${use('land',0,12)}${use('bay',0,7)}
    </g>`
  return `<g fill="var(--sea-rim)" stroke="var(--foam)" stroke-width="5">
      ${use('land',0,28)}${use('bay',0,18)}
    </g>
    <g fill="var(--cliff)">${ground}</g>
    <g stroke="var(--coast)" stroke-width="3" fill="var(--sand)">${use('land',0,5)}${use('bay',0,3)}</g>
    <use href="#is-land" fill="url(#is-moor)" stroke="var(--sand)" stroke-width="14"/>
    <use href="#is-bay" fill="var(--sand)"/>
    <path d="M121 211Q169 167 216 122Q297 63 356 130T498 175Q551 160 579 137Q519 224 441 209T332 212Q278 253 199 214Z" fill="var(--slope)"/>
    <path d="M137 176 207 77 230 104 272 27 366 159Q275 147 237 164T137 176Z" fill="var(--mountain)" stroke="var(--trunk)" stroke-width="2.5"/>
    <path d="M272 30 251 127 366 159ZM207 81 190 153 235 118Z" fill="var(--peak)"/>
    <path d="M190 102 207 77 226 100 213 98 206 105 202 99ZM238 90 272 29 311 82 285 76 278 87 267 71 259 85 252 80Z" fill="#fff9db"/>
    <path d="M76 248Q154 199 208 239T327 227Q269 278 178 263T76 265" fill="var(--hill)"/>
    <path d="M399 288Q454 225 521 249T703 288Q597 342 503 307Q440 293 399 288Z" fill="var(--hill)"/>
    <path d="M222 397Q274 368 373 440T582 442L509 484Q397 523 320 474T222 397Z" fill="var(--slope)"/>
    <path d="M633 181Q646 235 686 254L702 287Q656 271 631 252Z" fill="var(--hill)"/>
    <g fill="none" stroke-linecap="round">
      <use href="#is-road" stroke="var(--road)" stroke-width="20"/>
      <use href="#is-road" stroke="var(--ochre)" stroke-width="2.8" stroke-dasharray="3 10"/>
    </g>
    <path d="M155 164C111 244 247 200 249 292S207 355 241 426L279 505" fill="none" stroke="var(--water)" stroke-width="20"/>
    <path d="M165 229Q238 230 240 276M245 474l16 30" stroke="var(--foam)" fill="none" stroke-width="2.8"/>
    <path d="M38 297Q86 249 160 289C198 298 222 253 258 290S244 380 178 397Q45 441 48 371Q23 345 38 297Z" fill="var(--pond)" stroke="var(--shore)" stroke-width="7"/>
    ${scatter('wave', [[57,311,.74],[75,382,.78],[219,371,.64],[239,315,.54]])}
    <g transform="translate(235 411) rotate(-17)" stroke="#825734" stroke-width="2.3">
      <rect x="-25" y="-14" width="50" height="28" fill="#efba72" rx="3"/>
      ${repeat(5, i=>`<path d="M${-16+i*8}-13v26"/>`)}
      <path d="M-28-13h56m-56 24h56" stroke-width="5"/>
    </g>
    <g transform="translate(511 484) rotate(41)" fill="#ecb86f" stroke="#825734" stroke-width="2.1">
      <rect y="-14" width="104" height="28" rx="4"/>
      ${repeat(11, i=>`<path d="M${6+i*9}-13v26"/>`)}
      ${repeat(3, i=>`<circle cx="${12+i*41}" cy="13" r="4.4"/><circle cx="${12+i*41}" cy="-13" r="4.4"/>`)}
    </g>
    ${scatter('blade', [[97,256],[136,213,.8],[190,233,.75],[304,245],[314,299],[461,197],[381,165,.8],[391,153,.65],[509,203],[601,264,.69],[682,253],[708,305],[550,377],[448,415],[535,433,.75],[343,466,.71],[288,457],[159,446,.6],[475,489,.7]])}
    ${scatter('pine', [[136,199,.76],[162,192,1.16],[190,202,.89],[213,173,1.11],[355,149,.86],[379,139,.77],[400,155,1.07],[488,188,.9],[516,179,1.12],[545,195,.93],[563,226,.7],[592,238,.98],[688,234,.72],[656,267,.98],[456,260,.82],[476,272,.72],[304,480,.8],[274,397,.72],[292,415,.88],[533,401,1.01],[505,431,.84],[560,408,.85],[613,425,.72]])}
    ${scatter('tree', [[106,239,.82],[185,253,.67],[271,270,.84],[347,263,.85],[388,270,1.05],[474,336,1.11],[503,332,.78],[721,325,.99],[717,377,.77],[321,427,.78],[277,452,.77],[450,449,.72],[466,465,.81],[214,451,.83]])}
    ${scatter('bush', [[74,259,.8],[204,210,.94],[297,292,.93],[399,165,.8],[389,278,.75],[483,354],[223,439],[278,495],[322,498],[695,275,.75],[508,449,.76],[714,340],[567,288],[565,419],[484,534],[178,560]])}
    ${scatter('flower', [[161,249,.6],[201,259,.7],[358,443,.68],[473,380,.57],[340,289,.57],[215,185,.52],[602,293,.67],[560,345,.64],[731,355,.67],[515,300,.8],[510,315,.45]])}`
}

function compass() {
  return `<g id="wind-rose" transform="translate(82 90)" stroke="#376578" stroke-linejoin="round">
    <circle r="51" fill="#fff7d9" opacity=".85" stroke-width="2.3"/>
    <circle r="45" fill="none" stroke-width="1.7" stroke-dasharray="2 4"/>
    ${repeat(4, j=>`<path transform="rotate(${j*90})" d="M0-41 4-5 0 0-4-5Z" fill="#5b9ca1" stroke-width="1.4"/>`)}
    ${repeat(4, j=>`<path transform="rotate(${45+j*90})" d="M0-32 4-5 0 0-4-5Z" fill="#eed28b" stroke-width="1.4"/>`)}
    <text x="0" y="-57" font-family="Georgia,serif" text-anchor="middle" font-size="18" font-weight="bold" stroke="none" fill="var(--compass)">N</text>
    <g class="needle" transform="rotate(24)" stroke-width="2.5">
      <path d="M0-48 10 0 0 48-10 0Z" fill="#fff8d3"/>
      <path d="M0-48 10 0H-10Z" fill="#ec604a"/>
      ${dot(0,0,5.5,'#ffcf5f')}
    </g>
  </g>`
}

function observatory() {
  return `${use('spot',0,0)}
    <path d="M-66 37V11L-50-6H20V40Z" fill="#f4c079"/>
    <path d="M-76 15-56-11H-33L-38 15Z" fill="#bf734e"/>
    <path d="M-47 45V-7H43V45Z" fill="#ffe7b1"/>
    <path d="M14-6H42V41H14Z" fill="#d99e69" stroke="none"/>
    <path d="M-47-5A45 45 0 0 1 43-5" fill="#527f9d"/>
    <path d="M-38-10Q-32-41-10-43Q-26-35-28-10Z" fill="#8dcae0" stroke="none"/>
    <path d="M18-10Q14-42-2-49Q29-47 42-9Z" fill="#385778" stroke="none"/>
    <path d="m3-22 43-36 11 14-39 34Z" fill="#f3c574"/>
    <path d="m8-27 37-30" stroke="#fff0c1" stroke-width="4"/>
    <path d="M-6-26 6-36 27-11 11-7Z" fill="#41677d"/>
    <path d="M31-55 47-67 67-41 52-30Z" fill="#415876"/>
    <path d="M43-62 61-39" stroke-width="5" stroke="#9adaef"/>
    <rect x="-53" y="-10" width="102" height="11" rx="4" fill="#315575"/>
    <rect x="-53" y="38" width="101" height="9" rx="4" fill="#6a8185"/>
    ${use('door',-2,38)}
    ${use('window',-32,29,.76)}${use('window',27,29,.76)}
    ${use('pine',-69,47,.9)}${use('bush',59,42,1.15)}
    ${use('star',68,-63,.84)}${use('star',-47,-47,.85)}${use('star',-60,-32,.5)}`
}

function lighthouse() {
  return `${use('spot',0,0)}
    <g class="map-night" stroke="none" fill="url(#is-shine)"><path d="M-4-46-190-104V-32L-2-40Z" opacity=".8"/><path d="M-2-44-139-75V-48Z" opacity=".42"/></g>
    <path d="M-73 44v-33h79v34Z" fill="#fcf0c8"/>
    <path d="M-82 13-64-9H-5L8 12Z" fill="#d75338"/>
    ${use('window',-55,37,.78)}${use('window',-33,37,.78)}
    <path d="M-16-33 20-34 34 46H-28Z" fill="#fffbe9"/>
    <path d="M7-29H19L32 45H16Z" fill="#c6d4d1" stroke="none"/>
    <path d="M-19-14Q1-10 23-14L27 3Q3 8-22 3Z" fill="#f36646"/>
    <path d="M-29-36H32V-27L22-22H-19L-29-27Z" fill="#b14f3d"/>
    <path d="M-16-61 20-61V-36H-16Z" fill="#ffde76"/>
    <path d="M-4-58v20m12-20v20M-29-36v-10h12m36 0h13v10" stroke-width="2.4"/>
    <path d="M-24-60Q2-93 27-60Z" fill="#f25b40"/>
    <path d="M2-75v-10" stroke-width="3.5"/>
    ${dot(2,-85,3.6,'#fed064')}
    ${use('door',1,44,.95)}
    ${use('rock',52,39,1.5)}${use('rock',73,48,.86)}${use('rock',33,47,.83)}
    ${use('bush',-65,47,.93)}
    ${use('gull',60,-21,.8,9)}${use('gull',83,-41,.56,-8)}`
}

function fishing() {
  return `<ellipse cy="43" rx="79" ry="10" stroke="none" fill="#317895" opacity=".33"/>
    <g transform="translate(-12 20)" stroke="#6d503f" fill="#ba7953">
      <path d="M-45-5V21m32-25v24m36-24v23m38-29v28" stroke-width="6"/>
      <path d="M-64 4-56-9H62L72 4Z" fill="#df9b5f"/>
      <path d="M-35-6v9m19-9v9M5-6v9m20-9v9m16-9v9m15-9v9" stroke-width="2"/>
    </g>
    <path d="M-55 11v-37h74v38Z" fill="#ffc983"/>
    <path d="M-52-39v-18h12v20Z" fill="#ce7b47"/>
    <path d="M-68-19-45-47H13L32-19Z" fill="#d85c3a"/>
    <path d="M-54-27H18M-48-36H12" fill="none" stroke="#ff9b62"/>
    <path d="M-39-19-17-44 2-19Z" fill="#fff1be"/>
    ${use('door',-17,11,.95)}${use('window',-44,0,.72)}${use('window',8,0,.69)}
    ${use('pine',-67,8,.98)}
    <path d="M15 6 29-15 45-42" stroke-width="4" stroke="#664433" fill="none"/>
    <path d="M46-43Q89-45 63 28" fill="none" stroke-width="1.8"/>
    <g transform="translate(61 29) rotate(18)">
      <ellipse rx="8" ry="11" fill="#fff3cc"/>
      <path d="M-8 0A8 11 0 0 1 8 0Z" fill="#e35631"/>
    </g>
    <path d="M48 36h26m-23 6h17m-69 4h22" stroke="#fffbdd" fill="none"/>
    <g transform="translate(-41 44) rotate(-15)" stroke-width="2.4">
      <path d="M-21 1Q-8-16 10-3L20-9Q18-1 21 9L11 5Q-10 16-21 1Z" fill="#f4954e"/>
      ${dot(-12,0,1.4,'#264c5a')}
    </g>`
}

function library() {
  return `${use('spot',0,0)}
    ${use('tree',-67,37,1.27)}${use('tree',60,36,1.29)}
    <path d="M-59 44V-16H56V44Z" fill="#ffde9c"/>
    <path d="M-61 22h118M-59-3H55M-58 9H54" stroke="#daa76b" stroke-width="2"/>
    <path d="M-70-10-49-42H43L68-10Z" fill="#3d8579"/>
    <path d="M-52-18H54M-49-28H45" fill="none" stroke="#79ba96" stroke-width="3"/>
    <path d="M-23-14 0-37 24-15V43H-23Z" fill="#fff4ce"/>
    <path d="M-31-12 0-46 31-12" fill="none" stroke-width="7"/>
    <path d="M-30-13 0-46 30-13" fill="none" stroke="#56a694" stroke-width="3"/>
    <rect x="-62" y="38" width="124" height="9" rx="3" fill="#b77855"/>
    <path d="M-15-17q7-3 15 1 9-4 16-1V-3Q8-5 0-1q-7-4-15-2ZM0-16V-2" fill="#fdf9da" stroke-width="2.4"/>
    ${use('window',-41,26,1.1)}${use('door',0,38,1.17)}${use('window',39,26,1.1)}
    ${use('bush',-68,48,.99)}${use('bush',59,47,1.06)}
    ${use('flower',70,36,.73)}${use('flower',55,37,.54)}
    <path d="M29-45v-23h26l-8 9 8 7H29" fill="#ee8760" stroke-width="2.6"/>`
}

function meadow() {
  return `${use('spot',0,0)}${use('bush',48,31,1.6)}${use('bush',-47,22,1.4)}
    <path d="M23 36Q45 14 59 5T75 2Q76 12 63 25 86 23 78 33 50 47 23 36Z" fill="#dae9ee"/>
    <path d="M-65 36Q-64 21-64 8C-67-28-48-44-14-43S30-16 36 1Q48 11 62 31 49 42 22 43H-52Z" fill="#fffcf1"/>
    <path d="M-55 28Q-9 43 28 20L47 35Q9 45-51 38Z" fill="#dbe9ee" stroke="none"/>
    <path d="M-52 21Q-83 45-58 47L-28 36M7 22Q-22 39-11 47q13 5 34-10" fill="#f8fdff"/>
    <path d="M-57 4-73-2M-58 10-73 12M17 3 34-2M18 10 38 13" fill="none" stroke-width="2.6"/>
    ${[-41,3].map(x=>dot(x,0,5,'#25435a') + dot(x-1.4,-1.4,1.6,'white')).join('')}
    <g stroke="none">${dot(-42,1,1.8,'#fffffa')}${dot(2,1,1.8,'#fffffa')}
      <ellipse cx="-46" cy="12" rx="8" ry="5" fill="#ffb49c"/><ellipse cx="10" cy="12" rx="8" ry="5" fill="#ffb49c"/>
    </g>
    <path d="M-25 7Q-20 4-14 7L-20 12Z" fill="#3a4f5c"/>
    <path d="M-20 13q0 7-9 5m9-5q3 8 9 4" fill="none"/>
    <path d="M-55-29Q-14-54 21-25" stroke="#609358" stroke-width="9" fill="none"/>
    <g stroke="none">
      ${scatter('flower',[[-48,-35,.92,-21],[-29,-41,1.23],[-9,-41,1.04],[8,-34,.83],[66,-18,.92,-15],[46,-28,.67,12],[-78,23,.8]])}
    </g>
    <g transform="translate(40 -46) rotate(21)" stroke-width="2.4" stroke="#965a24">
      <path d="M-1 4Q-25-6-11-12 1-12 0 1 10-20 15-9 20 0 3 4 14 11 3 12L0 6Q-9 16-10 8Z" fill="#ffad3a"/>
      <path d="M-1 5V-3"/>
    </g>`
}

function bottle() {
  return `${use('spot',0,0,.82)}
    ${use('rock',55,34,1.1)}${use('rock',42,41,.83)}
    <g transform="translate(-3 -8) rotate(22)">
      <path d="M-14-53-17-73H16L13-49Z" fill="#d08d4e"/>
      <path d="M-14-65H0m5 5h8" stroke="#9f6239" stroke-width="2.5"/>
      <path d="M-16-49V-31Q-42-23-41-3L-36 42C-35 57 34 57 35 43L41-4Q40-23 15-31V-49Z" fill="url(#is-glass)"/>
      <path d="M-23-5-24 27Q-21 37-10 33L25 29V-4L-12 0Q-20-9-23-5Z" fill="#fff4cd"/>
      <path d="M-17 2-15 30M-6 8 15 6M-6 15 11 13M-5 22 15 20" stroke="#b4895d" stroke-width="2.3"/>
      <path d="M-31 6Q-35-14-17-19M-30 13l1 8" stroke="#f3fff0" stroke-width="6" fill="none"/>
      <rect x="-21" y="-55" width="42" height="13" rx="4" fill="#a8f3e1"/>
      <path d="M-17-37Q3-32 17-40L18-31Q5-25-17-29Z" fill="#e4553d"/>
      <g stroke="#8d4236" fill="#ff7251">
        <path d="M10-35Q35-57 35-39T10-35Q-1-9-11-24T10-35Z"/>
        <path d="M10-34Q12-16 33-15L44-17L38-23Q23-23 18-36Z"/>
        ${dot(12,-34,6,'#ffac54')}
      </g>
    </g>
    <g transform="translate(-53 28)" stroke="#963d31" stroke-width="2.6" fill="#f86c49">
      <path d="M-13 0q-21 1-13-12l5 4 2-4 5 10M11-1q19 4 14-12l-5 4-3-4-5 11"/>
      <path d="M-16 14q12-15 32 0M-22 9Q-2-8 22 8" fill="none"/>
      <ellipse cy="1" rx="14" ry="10"/>${dot(-6,-7,2.8,'#fff5d9')}${dot(6,-7,2.8,'#fff5d9')}
    </g>
    ${use('star',-71,-36,.68,11)}${use('star',55,-32,.76,15)}`
}

function office() {
  return `${use('spot',0,0)}${use('pine',-66,42,1.11)}
    <path d="M-65 43V-11L-34-36H38V43Z" fill="#ffe2ab"/>
    <path d="M-55-34v-20h16v21Z" fill="#b05a42"/>
    <path d="M-74-9-51-42H16L48-9Z" fill="#cc5141"/>
    <path d="M-60-17H30M-55-28H11" stroke="#f38159"/>
    <path d="M-32-12-5-42 21-12V44H-32Z" fill="#fff3c4"/>
    <path d="M-40-12-5-50 29-12" fill="none" stroke-width="8"/>
    <path d="M-40-12-5-50 29-12" fill="none" stroke="#ef6d51" stroke-width="4"/>
    ${use('window',-48,25,.98)}
    <rect x="-22" y="-23" width="33" height="21" rx="3" fill="#fffefa" stroke-width="2.6"/>
    <path d="m-21-21 16 12 15-13" fill="none" stroke="#ce513e" stroke-width="3"/>
    ${use('door',-5,41,1.25)}
    <path d="M-68 43h110" stroke-width="6"/>
    <path d="M-67 42h110" stroke="#cb8650" stroke-width="3"/>
    <g transform="translate(57 8)" stroke="#8a3d33">
      <path d="M-17 36v-56Q-15-38 2-37q15 0 16 17v56Z" fill="#dd4e35"/>
      <path d="M-10-13V27" stroke="#fc9869" stroke-width="4"/>
      <rect x="-21" y="-24" width="43" height="8" fill="#ff6e4b" rx="3"/>
      <path d="M-10-7h21" stroke="#4d3b35" stroke-width="5"/>
      <rect x="-5" y="3" width="13" height="14" fill="#ffdf9a" stroke-width="2"/>
      <rect x="-21" y="31" width="43" height="7" fill="#bf4937" rx="2"/>
    </g>
    <path d="M2-57Q-12-90 51-62" stroke="#877752" stroke-width="2.7" stroke-dasharray="2 6" fill="none"/>
    <g transform="translate(57 -57) rotate(16)" stroke-width="2.4">
      <path d="M-17-11H17V11H-17Z" fill="#fffef7"/>
      <path d="M-16-10 1 3 16-10" stroke="#be5a42" fill="none"/>
    </g>
    ${use('bush',-63,43)}`
}

function sunrise() {
  return `<g fill="none" stroke="var(--foam)" stroke-width="3.2">
      <path d="M-77 22h15m24 4h24m33-3h48M-69 39h35m25 9h34M40 36h37"/>
    </g>
    <g transform="translate(11 5)">
      <path d="M-56 1A55 55 0 0 1 56 1Z" fill="#ff9d58" stroke="#c97a46"/>
      <path d="M-43-4A43 43 0 0 1 42-4Z" fill="#ffdc65" stroke="none"/>
      <g stroke="#ffdc65" stroke-width="5.7" fill="none">
        ${repeat(9,j=>`<path transform="rotate(${j*20-80})" d="M0-68v${j%2?-8:-14}"/>`)}
      </g>
      <path d="M-56 2H57m-94 10h71m-56 11h43m-33 11H9" stroke="#ffe191" stroke-width="6"/>
    </g>
    ${use('gull',-55,-49,.77,-17)}${use('gull',-26,-27,.59,10)}
    <g transform="translate(-46 23) rotate(4)" stroke-width="2.9">
      <path d="M-32-5H32L18 9H-20Z" fill="#dc7050"/>
      <path d="M-29-4H26" stroke="#fff3b9" stroke-width="3"/>
      <path d="M-4-58V-6M-5-50Q-27-29-25-12H-5ZM3-42 25-13H3Z" fill="#fffbe0"/>
      <path d="M-4-61l18 6-18 6Z" fill="#eb5b42"/>
    </g>
    <path d="M-77 34q14 6 23 0 14 6 21 0 11 6 18 0" stroke="#fff7d2" fill="none"/>`
}

const art = { sky: observatory, light: lighthouse, pond: fishing, books: library, daisy: meadow, tide: bottle, post: office, dawn: sunrise }

function sign({ id, x, y, name, href, hint }) {
  const w = (name.length * 22 + 36) / 2
  return `<a data-stop="${id}" data-hint="${hint}" href="${href}" aria-label="${name}，${hint}" transform="translate(${x} ${y})">
      <rect class="hit" x="-95" y="-87" width="190" height="187" fill="transparent"/>
      <g class="building" stroke="#2c4b59" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${art[id]()}</g>
      <g transform="translate(0 75)">
        <g class="place-name">
          <rect x="-${w}" y="-19" width="${w*2}" height="40" rx="11" fill="#214e62" opacity=".27"/>
          <rect class="plaque" x="-${w}" y="-22" width="${w*2}" height="40" rx="11" fill="#fffbe9" stroke="#43636b" stroke-width="2.5"/>
          <text text-anchor="middle" y="6" font-size="22" font-weight="650" fill="#25495a">${name}</text>
        </g>
      </g>
      <g transform="translate(-62 -46)" aria-hidden="true">
        <g class="flag">
          ${dot(0,0,24,'#b14432')}
          <circle r="21" stroke="#fff9de" stroke-width="3.5" fill="#c54831"/>
          <text x="0" y="8" fill="#fffdf3" text-anchor="middle" font-size="24" font-family="Arial,sans-serif" font-weight="bold"></text>
        </g>
      </g>
    </a>`
}

export function island(places) {
  return `<svg class="cape-art" viewBox="0 0 800 736" fill="none" stroke-linejoin="round" stroke-linecap="round" role="group" aria-label="海风岬的八处地标">
    <style>${sheet}</style>
    ${definitions()}
    <g aria-hidden="true">
      ${sea()}${hills()}${compass()}
      <use href="#is-course" stroke="#fff7cb" stroke-width="9"/>
      <use href="#is-course" stroke="#d4543d" stroke-width="5" stroke-dasharray="4 11"/>
    </g>
    ${places.map(sign).join('')}
  </svg>`
}
