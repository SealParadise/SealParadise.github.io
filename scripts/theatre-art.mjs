import { repeat, shipyard, use } from './vessel.mjs'

// One unit is 0.1 mm at actual size. Thread the strip from behind the card,
// across its face and back again. At either end at least 14 mm remains to grip.
export const stage = {
  card: 1640, height: 1040, length: 2500, band: 340,
  left: 300, right: 1340, top: 524, slack: 10,
  start: 530, finish: 1110, grip: 140
}
const { card, height, length, band, left, right, top, slack, start, finish, grip } = stage
export const outset = start - length / 2
export const travel = finish - start

const stroke = '#214457'
const textFace = 'PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
const gradient = (id, colors) => `<linearGradient id="sea-${id}" x2="0" y2="1">${colors.map((color, i) =>
  `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('')}</linearGradient>`

function trees(trees) {
  return trees.map(([x, y, s]) => use('spruce', x, y, s)).join('')
}

function hills() {
  return `<rect width="1640" height="430" fill="url(#sea-sunset)"/>
    <circle cx="767" cy="363" r="193" fill="#ffde8c" opacity=".42"/>
    <circle cx="767" cy="363" r="150" fill="#fff4be"/>
    <g fill="#f9ba8a">
      <path d="M532 289h183l-35 9H539Zm268 38h210l-40 12H814Z"/>
    </g>
    <g fill="#fff6d7">
      ${use('cloud',260,204,2.2)}${use('cloud',99,169,1.8)}${use('cloud',1149,183,1.34)}
      ${use('cloud',535,229,.89)}${use('cloud',1610,115,1.66)}
      <path d="M183 209h321l-110 9H163Zm311 37h115l-15 5h-94Zm480-42h133l41-8h-144Zm-196 56h176l-23 7H801Z"/>
    </g>
    ${use('bird',676,130,2.1,-11)}${use('bird',756,168,1.5,7)}
    ${use('bird',957,264,1.3,9)}${use('bird',1006,241,.9,-8)}
    <path d="M0 350Q221 251 373 352Q432 306 547 376Q619 354 728 426H0Z" fill="#9d94ad"/>
    <path d="M665 425Q890 395 961 343Q1058 299 1198 375L1640 293V425Z" fill="#ae91a4"/>
    <path d="M0 304Q246 317 372 395Q463 371 596 425H0Z" fill="#6e8098"/>
    <rect y="420" width="1640" height="504" fill="url(#sea-bay)"/>
    <path d="M570 422H958M627 440H841m-120 17h169m-276 25h82m28-5h78m25 8h77m-190 20h-29m40-2h101" stroke="#fff1ae" stroke-width="9" fill="none"/>
    <path d="M923 441Q975 387 1060 384Q1188 335 1306 366Q1564 263 1674 342V447Z" fill="#467469" stroke="#325663" stroke-width="5"/>
    ${trees([[1490,324,1.05],[1590,320,1.64],[1543,327,1.2],[1160,375,.74],[1092,388,.68],[1042,404,.58]])}
    <path d="M995 414Q1112 357 1242 380Q1371 317 1472 347Q1553 341 1655 296V435Z" fill="#94aa69"/>
    <path d="M946 416L1140 395 1249 402 1334 379 1508 364 1642 380V453H904Z" fill="#b57a59" stroke="#61565a" stroke-width="5"/>
    <path d="M976 416l167-15 84 8m77-8 52-17 125-9m27 5 94 6" fill="none" stroke="#edb469" stroke-width="10"/>
    <path d="m1030 450 31-25m41 20 7-24m107 24 11-16m122 21 45-49m35 44 12-22m93 22 17-35" stroke="#76544a" stroke-width="8"/>
    <path d="M1310 146 954 112 934 205 1310 166Z" fill="#fff7b0" opacity=".55"/>
    ${use('beacon',1340,238,3.48)}
    <path d="M826 451h206m-113 20h117m40-17h173m51 13h281" stroke="#fff6ce" stroke-width="7"/>
    <path d="M0 363Q99 337 177 358Q269 355 388 432H0Z" fill="#385c66"/>
    ${trees([[181,371,.95],[103,389,1.49],[238,375,1.22],[281,385,.65]])}
    <path d="M0 345Q154 351 390 428H0Z" fill="#8fa960"/>
    <path d="M0 418 74 405C140 413 258 376 350 423L414 445H0Z" fill="#987759" stroke="#534c48" stroke-width="6"/>
    <path d="M0 451h406m-63 21h86M56 474h163" stroke="#fff0c2" stroke-width="7"/>`
}

function wharf() {
  return `<g transform="translate(1502 673)">
      ${use('mate',0,0,1.52,-6)}
      <g transform="translate(-118 28) rotate(9)" stroke="#27475c" stroke-width="5">
        <path d="M41 82C-17 65-63-58-34-75C-9-95 45-27 56-9" fill="#c1dae4"/>
        <path d="M-36-68q-2 15 11 32m8-34 14 27" fill="none" stroke="#7d9eae"/>
        <path d="M-39-99l-2-21m19 24 11-18m6 30 17-12" fill="none" stroke="#fff5be" stroke-width="9"/>
      </g>
      <rect x="-153" y="74" width="315" height="152" fill="#b46c45" stroke="#6a4440" stroke-width="7"/>
      <rect x="-158" y="71" width="314" height="37" fill="#f7c174" stroke="#764337" stroke-width="7" rx="7"/>
      <path d="M-127 85h88m14 0h21M-144 145h289m-258 18h51m44 19h57m-44-59h80" fill="none" stroke="#804a36" stroke-width="6"/>
      <path d="M-86 112v103m151-104v102" stroke="#673a36" stroke-width="26"/>
      <path d="M-86 112v103m151-104v102" stroke="#d58c54" stroke-width="14"/>
      ${use('paw',61,71,1.72,11)}
    </g>
    <g transform="translate(140 755) rotate(-9)" stroke="#723f33" stroke-width="8">
      <ellipse rx="83" ry="18" cy="77" fill="#327391" stroke="none" opacity=".8"/>
      <path d="M-25 24-9-58H9L25 24Z" fill="#fffae1"/>
      <path d="M0-60v-86" stroke="#32536a" stroke-width="12"/>
      <path d="M0-145q44 11 88-4l-10 30 10 30Q47-76 0-89Z" fill="#ed6643"/>
      <path d="M-52 72Q-90 9 0 9T52 72Z" fill="#ef7950"/>
      <path d="M-56 50H56" stroke="#fff1ae" stroke-width="15"/>
      <circle cy="-62" r="18" fill="#ffca52"/>
    </g>`
}

function glitter(width, count, y, spread) {
  return `<path d="${repeat(count, i => 'M' + (20 + 349*i % (width-100)) + ' ' + (y+47*i%spread) + 'h' + (14 + i*29%46) + 'm15 0h6')}" stroke="#fff4c5" stroke-width="6" stroke-linecap="round" opacity=".7"/>`
}

function cardArt() {
  return `<g id="sea-card" stroke-linejoin="round" stroke-linecap="round">
    <rect width="${card}" height="${height}" fill="#fff5d8"/>
    <g clip-path="url(#sea-frame)">
      ${hills()}${glitter(card, 20, 454, 61)}
      <rect y="${top}" width="${card}" height="${band}" fill="url(#sea-strip-water)"/>
      ${glitter(card, 47, top+30, band-60)}
      ${wharf()}
      <path d="M-10 868Q151 849 260 893Q396 857 505 884T783 882Q910 854 1036 887T1346 867Q1452 895 1651 850V1002H-10Z" fill="#287393"/>
      <path d="M32 869q85-14 178 13m298 2q69 20 166 9m165-21q50-8 151 7m134 22q109-3 185-27m97 3 165-21" fill="none" stroke="#aceaed" stroke-width="6"/>
      <g fill="#fff7bf">${use('spark',1189,490,1.7)}${use('spark',522,460,2)}</g>
    </g>
    <rect x="28" y="28" width="1584" height="888" fill="none" stroke="${stroke}" stroke-width="7" rx="18"/>
    <g font-family="${textFace}">
      <text x="58" y="1002" font-size="65" font-weight="700" letter-spacing="9" fill="${stroke}">海风号</text>
      <g transform="translate(306 973) rotate(-5)" fill="#b74630">
        <rect x="-9" y="-33" width="125" height="69" rx="10"/>
        <text x="54" y="19" text-anchor="middle" font-weight="600" font-size="45" fill="#fff5d8">归航</text>
      </g>
      <path d="M459 978q20-15 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#57959d" stroke-width="7"/>
      <text x="1582" y="1000" text-anchor="end" font-family="Arial,sans-serif" font-weight="700" font-size="67" letter-spacing="1" fill="${stroke}">SealParadise</text>
    </g>
  </g>`
}

function pullTab() {
  // The note fits completely behind the 30 mm margin *including on paper*.
  // The exposed grip to the left mustn't give the surprise away.
  return `<g id="sea-tab" stroke-linejoin="round" stroke-linecap="round">
    <rect width="${length}" height="${band}" fill="url(#sea-strip-water)"/>
    ${glitter(length, 55, 19, band - 40)}
    <g fill="#ffefad">${use('spark',1821,112,1.9)}${use('spark',727,242,2.1)}${use('spark',1030,59,1.75)}</g>
    <g transform="translate(871 160) rotate(-5)" font-family="${textFace}" text-anchor="middle">
      <rect x="-117" y="-108" width="234" height="235" fill="#2b7190" opacity=".65" rx="11"/>
      <path d="M-116-109H116V114H-116Z" fill="#fffbde" stroke="#7c4c38" stroke-width="6"/>
      <path d="M-98-91H98V96H-98Z" fill="none" stroke="#d5b887" stroke-dasharray="6 10" stroke-width="3"/>
      <path d="M0-44C-38-60-21-90 0-68C21-90 38-60 0-44Z" fill="#d8563d"/>
      <text y="13" font-size="49" font-weight="700" fill="${stroke}">换我来</text>
      <text y="74" font-size="49" font-weight="700" fill="${stroke}">接你啦</text>
    </g>
    ${use('boat',length/2,170,1.89)}
    <g transform="translate(1654 147)" fill="#efb24a" stroke="#935136" stroke-linejoin="round" stroke-width="5">
      <path d="M-40 9Q-14-39 39-18Q64-4 62 10Q10 33-41 18L-75 44Q-64 12-80-11Z"/>
      <path d="M-20-14l-7-21q27-1 37 11" fill="#da6741"/>
      <path d="M-4 4q-15-6-17 14L-1 14" fill="#fff7bc" stroke-width="4"/>
      <circle cx="36" cy="1" r="6" fill="#30475a" stroke="none"/>
      <path d="M69-14q25-21 26-32M-90-42l18 12M35-49l-2-21" stroke="#ffedac" stroke-width="7"/>
    </g>
    ${[0, 1].map(side => `<g transform="translate(${side ? length : 0} 0) scale(${side ? -1 : 1} 1)">
      <path d="M0 0H${grip}V${band}H0Z" fill="${side ? '#1a5774' : '#b9422d'}"/>
      <path d="M${grip} 0V${band}" stroke="#fffde7" stroke-width="7" stroke-linecap="butt"/>
      <path d="M103 170H38l29-31m-29 31 29 31" stroke="#fffde7" fill="none" stroke-width="14"/>
      <path d="M38 63h58m-58 214h58" stroke="#ffe4a8" stroke-width="9"/>
    </g>`).join('')}
  </g>`
}

export function theatreDefs() {
  return `<svg class="puppets" width="0" height="0" aria-hidden="true"><defs>
    ${shipyard()}
    ${gradient('sunset', ['#76b6dd','#ffc69c','#ffc36c'])}
    ${gradient('bay', ['#f6cd89','#55b3b9','#26859a','#2d7594'])}
    ${gradient('strip-water', ['#69b9bc','#3996ac','#2a829e'])}
    <clipPath id="sea-frame"><rect x="28" y="28" width="1584" height="888" rx="18"/></clipPath>
    <clipPath id="sea-window">
      <rect x="${-length}" width="${length}" height="${height}"/>
      <rect x="${left}" width="${right-left}" height="${height}"/>
      <rect x="${card}" width="${length}" height="${height}"/>
    </clipPath>
    <g id="sea-spruce" stroke="#244c50" stroke-width="5" stroke-linejoin="round">
      <path d="M0 26V-48" stroke-width="16"/>
      <path d="M0-99-27-58H-16L-36-30H-23L-45 1H46L23-30H37L14-58H27Z" fill="#356b61"/>
      <path d="M5-90 28-56H15L34-33" fill="none" stroke="#efc471" stroke-width="6"/>
    </g>
    ${cardArt()}
    ${pullTab()}
  </defs></svg>`
}

export function preview() {
  return `<svg class="paper-stage" viewBox="-165 -14 ${card+330} ${height+28}" role="img" aria-label="海风岬的黄昏，小白开着邮船，斑斑在灯塔下挥手。">
    ${use('card')}
    <g stroke="#344352" opacity=".64" stroke-width="10" stroke-linecap="round">
      ${[left,right].map(x => `<path d="M${x} ${top-slack}v${band+2*slack}"/>`).join('')}
    </g>
    <g clip-path="url(#sea-window)">
      <use href="#sea-tab" class="moving-strip" y="${top}" x="${outset}" style="--distance:${travel}px"/>
    </g>
  </svg>`
}
