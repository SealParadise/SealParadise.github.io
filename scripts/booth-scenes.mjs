// The eight backdrops share a horizon. Keep the landmark above and between
// the two heads. The small guest only lands on the rail in the final print.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const scatter = (id, points) => points.map(([x, y, scale = 1, angle = 0]) =>
  `<use href="#set-${id}" transform="translate(${x} ${y}) scale(${scale}) rotate(${angle})"/>`).join('')

const palette = {
  morning: ['#7fbadb','#f5b9b6','#ffe195'],
  noon: ['#67bdec','#e7fbff'],
  jade: ['#70c4d4','#fff6bd'],
  evening: ['#293866','#ae7ab1','#ffb88a'],
  midnight: ['#10275c','#4b51a5','#8a97cc'],
  sea: ['#378bb6','#65d3d6','#c8f6de'],
  lake: ['#51a2a0','#8bdbb5'],
  night: ['#675591','#29577e','#123453'],
  paper: ['#ffe598','#dd865c'],
  hill: ['#cce787','#69b785']
}

function defs() {
  const paints = Object.entries(palette).map(([name, stops]) =>
    `<linearGradient id="wash-${name}" x2="0" y2="1">${stops.map((c,j) =>
      `<stop offset="${j/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')
  return paints + `<g id="set-cloud">
      <path d="M-142 6Q-105-8-77-5Q-76-39-32-32C-8-95 78-80 82-23Q118-28 128-2L166 4Z" fill="#fffdf0" opacity=".86"/>
      <path d="M-42-7Q-17-43 22-30Q38-61 64-39L86-9Z" fill="#ffe8d3" opacity=".6"/>
      <path d="M-112 21h67m10 0h19M23 15h181" stroke="#fffdf1" stroke-width="5" fill="none" opacity=".7"/>
    </g>
    <path id="set-gull" d="M-28-5Q-16-9 0 4Q7-10 25-13" fill="none" stroke="#416786" stroke-width="5"/>
    <path id="set-spark" d="M0-19Q2-1 14 0Q2 1 0 19Q-2 1-14 0Q-2-1 0-19Z" fill="#fff6bc"/>
    <g id="set-sail" stroke="#37566a" stroke-width="5">
      <path d="M-56 3H51L31 30H-40Z" fill="#ed6944"/>
      <path d="M-51 10H42" stroke="#fff1cb"/>
      <path d="M-6-85V2M-13-63Q-52-42-48-7H-13ZM2-71 47-7H2Z" fill="#fffbde"/>
      <path d="M-6-87 29-80-6-69Z" fill="#f85737"/>
      <path d="M-60 32Q-47 38-30 31T1 32T33 33T61 31" stroke="#d8fffc" fill="none"/>
    </g>
    <g id="set-pine">
      <path d="M0 4V-44" stroke="#414954" stroke-width="9"/>
      <path d="M0-130-26-75H-18L-37-41H-25L-50-10Q0 2 50-10L25-41H37L18-75H26Z" fill="#327d78"/>
      <path d="M0-130V-4L-50-10-25-41H-37L-18-75H-26Z" fill="#64a277"/>
    </g>
    <g id="set-daisy">
      <path d="M0 40V-4M0 28-18 18M0 35l16-12" stroke="#44805e" stroke-width="5"/>
      ${repeat(7, i=>`<ellipse cy="-12" rx="7" ry="13" fill="white" transform="rotate(${51.43*i})"/>`)}
      <circle r="10" fill="#ffb739"/>
    </g>
    <g id="set-sprig" fill="#307568">
      <path d="M0 0Q53-30 146-42" stroke="#2a665a" stroke-width="7" fill="none"/>
      <path d="M38-17Q30 6 20 53Q58 20 38-17M64-30Q97-69 149-56Q112-37 64-30M93-31Q123-26 153 29Q95 4 93-31M138-41Q179-53 216-8Q168-12 138-41"/>
    </g>
    <g id="set-heart">
      <path d="M0 27C-52-5-17-36 0-15C17-36 52-5 0 27Z" fill="#fe7462" stroke="#fff8d9" stroke-width="5"/>
      <path d="M-16-6q2-6 7-6" stroke="white" stroke-width="5" fill="none"/>
    </g>`
}

const water = `<path d="${repeat(64, i => `M${(i*279+21)%960} ${258+i*19%222}h${i%9*4+12}m13 0h3`)}" stroke="#fffefd" opacity=".55" stroke-width="4"/>`
const stars = `<path d="${repeat(76, i => `M${i*307%953} ${(i*i*23+7*i+18)%249}h.1`)}" stroke="#fff5db" opacity=".82" stroke-width="4.5"/>
  ${scatter('spark', [[86,151,.58],[901,44],[521,58,.5],[314,78],[343,47,.42],[714,53,.6],[132,29,.7],[860,177,.57]])}`
const clouds = scatter('cloud', [[72,117,1.13],[272,67,.41],[887,97,1.18],[625,73,.33]])
const birds = scatter('gull', [[159,52,.83,10],[212,80,.48,-9],[748,78,.54,12],[792,47]])

function coast(sky, sea = 'sea') {
  return `<rect width="960" height="248" fill="url(#wash-${sky})"/>
    <rect y="246" width="960" height="239" fill="url(#wash-${sea})"/>
    ${water}`
}

function dawn() {
  return `${coast('morning')}
    <path d="M0 245 0 161Q78 148 161 192T401 239L412 246M960 246V169Q855 143 751 204T561 246Z" fill="#90799d" opacity=".7"/>
    <circle cx="480" cy="187" r="127" fill="#ffde83" opacity=".42"/>
    <circle cx="480" cy="187" r="83" fill="#fff6be"/>
    ${clouds}${birds}
    <path d="M0 242H960M318 238H620M385 253H574M421 271H528M388 278H557M446 300H534M432 325H519M459 357h82M414 386h83M472 408h57" stroke="#ffe493" stroke-width="9" fill="none"/>
    <path d="M391 176h73m53 19h114M43 186h230" stroke="#fff6d2" stroke-width="7" fill="none"/>
    ${scatter('sail',[[65,240,.76,-5],[881,250,.46],[916,268,.71,6]])}
    ${scatter('spark',[[52,350,.74],[448,233,.51],[518,275],[492,341,.73],[45,305],[919,286]])}`
}

function daisy() {
  return `${coast('noon')}${clouds}${birds}
    <path d="M0 212Q144 83 274 163T533 204Q783 84 960 194V281H0Z" fill="#73b7ae"/>
    <path d="M0 283Q153 198 302 235Q515 159 960 266V480H0Z" fill="url(#wash-hill)"/>
    <g stroke="#715445" stroke-width="5" fill="#fff3c7">
      <path d="M414 230 438 99H518L549 230Z"/>
      <path d="M417 110Q479-3 546 110Z" fill="#d95640"/>
      <path d="M462 228V190Q480 160 498 190V228" fill="#bd8548"/>
      <path d="M420 144H538M415 154H542" stroke="#df9f60" fill="none"/>
      <g transform="translate(480 103) rotate(30)">
        ${repeat(4,i=>`<path d="M0 0V-87H27V-26H0M2-67H25M2-46H25" transform="rotate(${i*90})"/>`)}
        <circle r="12" fill="#ffba4b"/>
      </g>
    </g>
    <path d="M0 289Q297 333 511 242Q744 165 960 291V483H0Z" fill="#7fbd66"/>
    ${scatter('daisy',[[23,248,1.6,-21],[83,230,.81,22],[465,281,.9],[519,275,.6,-12],[461,391,1.55,-21],[508,409,1.8,19],[898,286,1.32,-22],[940,215,.83],[911,403,1.47],[45,428,1.14],[6,308,.7],[950,360]])}`
}

function pond() {
  return `${coast('jade', 'lake')}${clouds}
    <path d="M0 0Q121 4 197 87T343 169Q441 36 510 87T650 168Q709 82 765 102Q854 4 960 34V231H0Z" fill="#5caaa0" opacity=".47"/>
    <path d="M0 165Q63 73 245 156T526 198Q654 89 786 169Q913 108 960 85V246H0Z" fill="#44988b"/>
    <path d="M0 225Q89 177 172 199T371 220Q486 239 638 203T960 211V248H0Z" fill="#a1c766"/>
    <g fill="none" stroke-linecap="butt">
      <path d="M308 233Q471 57 647 233" stroke="#974638" stroke-width="36"/>
      <path d="M308 219Q471 43 647 219" stroke="#f99552" stroke-width="13"/>
      <path d="M293 180Q471 1 662 180" stroke="#ae462f" stroke-width="12"/>
      <path d="M351 122v61m60-95v53m67-64v53m68-40v55m58-25v66" stroke="#ae462f" stroke-width="11"/>
    </g>
    ${scatter('sprig',[[0,30,1.5,6],[-2,118,1.15,-2],[934,16,1.26,180],[971,69,1,167]])}
    <path d="M12 300h54m386-48h57m-35 22h37m-86 11h59m389 87h73" stroke="#dbf7c8" stroke-width="7"/>
    <ellipse cx="492" cy="420" rx="76" ry="17" fill="#358675"/>
    <path d="M490 413Q451 417 448 373Q464 372 476 388Q472 360 491 343Q508 358 509 388Q523 372 536 374Q525 417 490 413Z" fill="#ffb5b9" stroke="#ffede0" stroke-width="4"/>`
}
function sky() {
  return `${coast('midnight', 'night')}
    <path d="M-50 214Q412 104 502 97T1030 10" fill="none" stroke="#aea2ff" stroke-width="134" opacity=".12"/>
    ${stars}
    <path d="M712 48 595 94 679 67Z" fill="#fff8d8"/>
    ${scatter('spark', [[595,94,.8]])}
    <path d="M0 260 116 116 211 201 336 78 421 192 477 221 613 139 702 182 833 82 960 218V480H0Z" fill="#2d477a"/>
    <path d="M289 126 336 78 372 128 331 106 323 132 320 116Z" fill="#fbe8d6"/>
    <path d="M0 382Q214 206 424 247Q645 277 960 222V480H0Z" fill="#235565"/>
    ${scatter('pine', [[5,297],[56,291,.73],[878,279,1.02],[945,259,1.15],[330,247,.87]])}
    <g transform="translate(467 160)" stroke="#293959" stroke-width="6" fill="#ffde9b">
      <path d="M-73-7H71V102H-73Z"/>
      <path d="M-78-8A78 78 0 0 1 78-8Z" fill="#7395c9"/>
      <path d="M-62-19Q-55-53-21-66" stroke="#cef0fd" stroke-width="8" fill="none"/>
      <path d="M-19-47 68-121 93-91 20-29Z" fill="#ffd77a"/>
      <path d="M-22-48 0-67 32-29 12-12ZM46-119 71-140 112-89 86-69Z" fill="#6384a6"/>
      <path d="M63-132 104-82" stroke="#bdefff"/>
      <rect x="-85" y="-14" width="170" height="17" rx="3" fill="#6d7291"/>
      <path d="M-46 29v24m47-24v24m45-24v24" stroke="#fffdd0" stroke-width="18"/>
    </g>
    ${scatter('spark', [[42,248],[924,332],[483,326,1.22],[509,367,.76],[457,275,.61]])}`
}

function light() {
  return `${coast('evening','night')}${stars}
    <circle cx="127" cy="92" r="43" fill="#ffe3ab" opacity=".2"/>
    <path d="M138 59a34 34 0 1 0 17 52Q110 102 138 59" fill="#fff3bf"/>
    <path d="M0 238Q368 148 599 218L960 234V247H0Z" fill="#614c76"/>
    <path d="M470 90 0 30V166L473 119Z" fill="#fff8ba" opacity=".36"/>
    <path d="M470 90 0 51V125L470 107Z" fill="#fff3a8" opacity=".42"/>
    <path d="M278 249Q452 168 650 228L747 270H275Z" fill="#28506a"/>
    <g transform="translate(480 137)" stroke="#37415e" stroke-width="6" fill="#fffada">
      <path d="M-112 88V31H-15V88Z"/>
      <path d="M-125 34-97 0H-15V34Z" fill="#d75648"/>
      <path d="M-42 95-24-23H23L43 95Z"/>
      <path d="M-28 6Q-1 19 28 6L33 39Q0 52-34 39Z" fill="#ea5341"/>
      <path d="M-33-22H33V-68H-33Z" fill="#ffde64"/>
      <path d="M-39-68Q0-125 39-68ZM0-94V-111" fill="#df5343"/>
      <path d="M-48-27H48V-12H-48Z" fill="#e58555"/>
      <path d="M-12-30V-65M12-30V-65M-46-27V-44H-35M46-27V-44H35" stroke-width="4"/>
      <circle cy="-47" r="45" fill="#ffe264" opacity=".28" stroke="none"/>
      <circle cy="-47" r="14" fill="#fffde7" stroke="none"/>
    </g>
    <path d="M405 268H556M470 279h47M439 301h77M478 317h59M444 359h74M477 380h42M452 425h61" stroke="#fff29e" stroke-width="7"/>
    ${scatter('spark', [[452,339],[506,450,.55],[516,297,.72],[51,370]])}`
}

function post() {
  const bunting = x => `<g transform="translate(${x} -3) scale(${x ? -1 : 1} 1)">
      <path d="M0 0Q172 166 383 0" fill="none" stroke="#44617a" stroke-width="4"/>
      ${['#ed604a','#ffce4d','#2d9999','#ed604a','#ffce4d','#2d9999'].map((c,i) =>
        `<path transform="translate(${45+i*57} ${78-(i-2.4)**2*7}) rotate(${30-i*12})" d="M-23 0H23L0 54Z" fill="${c}"/>`).join('')}
    </g>`
  return `${coast('noon')}${clouds}
    <path d="M0 272Q48 131 163 161T329 162Q428 133 552 192T810 199L960 145V254Z" fill="#58a88d"/>
    <path d="M0 283Q170 339 339 289Q599 213 960 292V479H0Z" fill="#ffdf90"/>
    <g stroke="#924338" stroke-width="6" fill="#fff4cf">
      <path d="M319 252V117H654V253Z"/>
      <path d="M285 135 321 67H634L692 135Z" fill="#d95c39"/>
      <path d="M326 92H647M300 114H661" stroke="#ff9967"/>
      <path d="M394 264V109L480 32 567 109V264Z"/>
      <path d="M372 120 480 18 588 120" stroke="#f26149" stroke-width="17" fill="none"/>
      <rect x="437" y="95" width="86" height="52" rx="6" fill="#fff"/>
      <path d="M440 101 480 130 521 101" stroke="#d95140" fill="none"/>
      <path d="M440 275V186H517V275" fill="#51aaa8"/>
      <path d="M479 194V270M353 178v58m253-58v58" stroke="#317179"/>
      <rect x="416" y="325" rx="42" width="128" height="203" fill="#da4c3c"/>
      <rect x="402" y="366" rx="9" width="154" height="19" fill="#f36953"/>
      <path d="M445 405H515" stroke="#4d3035" stroke-width="11"/>
    </g>
    ${bunting(0)}${bunting(960)}`
}

function books() {
  const shelf = i => `<g transform="translate(${i*960} 0) scale(${i?-1:1} 1)">
    <rect width="263" height="480" fill="#754235"/>
    ${repeat(3,row => `<g transform="translate(0 ${133+165*row})">
      ${repeat(7,j=>{
        const height = 127 - (j*29+row*41)%48
        const colour = ['#4e9285','#bf6946','#f6b953','#a94036','#577790'][(j+3*row)%5]
        return `<rect x="${j*35}" y="-${height}" width="32" height="${height}" rx="5" fill="${colour}"/>
        <path d="M${5+j*35} ${13-height}h22m-22 9h22" stroke="#ffdf83" stroke-width="3"/>`
      })}
      <rect y="-1" width="253" height="25" fill="url(#wash-paper)"/>
    </g>`)}
    <path d="M255 0V480" stroke="#c97d40" stroke-width="27"/>
  </g>`
  return `${coast('jade','lake')}
    <path d="M175 136Q295 47 389 108T549 172Q688 7 843 119V483H175Z" fill="#76ab68"/>
    <g fill="#ecf5a0" opacity=".66">${repeat(24,i=>`<circle cx="${280+i*89%410}" cy="${100+i*52%120}" r="${6+i*5%22}"/>`)}</g>
    <path d="${repeat(54,i=>`M${270+i*97%446} ${i*163%360}l-8 31`)}" stroke="white" opacity=".55" stroke-width="4"/>
    <path d="M187 12H775M220 183H743M368 0V267M597 0V267" stroke="#995c37" stroke-width="21"/>
    ${shelf(0)}${shelf(1)}
    <path d="M480 0V108" stroke="#684731" stroke-width="8"/>
    <circle cx="480" cy="143" r="113" fill="#ffdf84" opacity=".45"/>
    <circle cx="480" cy="152" r="26" fill="#fffac7"/>
    <path d="M391 140Q400 81 480 70Q555 76 569 140Z" stroke="#295c49" stroke-width="7" fill="#168063"/>
    <path d="M410 124Q417 105 450 96" stroke="#91df9b" stroke-width="9" fill="none"/>
    <path d="M385 146H575" stroke="#ffda73" stroke-width="12"/>
    <path d="M364 476V325H557V476" fill="#9e4435"/>
    <path d="M429 339H555V377H439M470 388H591V422H450M453 438H565V470H400" fill="#ffdf9c"/>`
}

function tide() {
  return `${coast('noon')}${clouds}${birds}
    <path d="M-10 252Q126 146 263 207Q309 214 367 247ZM625 252Q840 128 980 177V252Z" fill="#599893"/>
    ${scatter('sail', [[47,267,.7,8],[898,301,.84,-7]])}
    <path d="M0 396Q148 421 285 398T647 376T960 412V483H0Z" fill="#ffdb92" stroke="#f9fff0" stroke-width="14"/>
    <g transform="translate(483 233) rotate(17)" stroke="#246977" stroke-linejoin="round" stroke-width="7">
      <path d="M-28-91-32-131H31L27-90Z" stroke="#885133" fill="#db995f"/>
      <path d="M-26-103V-60Q-77-47-73 3L-65 98Q0 125 65 98L73-3Q74-48 25-60V-103Z" fill="#8bdbcf"/>
      <path d="M-47-3H42V73L-47 71Q-63 21-47-3Z" fill="#fff2bd"/>
      <path d="M-26 17H16M-25 32H31M-26 48H16" stroke="#bc7c51" stroke-width="5"/>
      <path d="M-50-13Q-51-36-28-40M-55 6v8" stroke="#fffde3" stroke-width="10"/>
      <rect x="-39" y="-106" width="78" height="22" rx="6" fill="#e7fff7"/>
      <path d="M-30-71Q0-66 32-74Q62-107 79-90L58-68Q99-47 65-37L29-70" fill="#fc7c56" stroke="#b94838" stroke-width="9"/>
    </g>
    <path d="M341 306q45 13 108 10t102 1 110-6M403 336h168" stroke="#eafff3" stroke-width="10" fill="none"/>
    ${scatter('spark',[[405,124],[536,86,.73],[359,180,.56],[890,393],[516,311,.6]])}`
}
// Centred on the sill, with room for both flippers even in the last pose.
const guests = {
  dawn: `<g stroke="#3c5769" fill="#fffdf2">
    <path d="M-22 12-26 32h9M7 14 4 31h9" fill="none" stroke="#ad5b26" stroke-width="6"/>
    <path d="M-36-17Q-25-58 2-56Q26-58 30-28L57-22 33-11Q29 19-14 18Q-57 14-62-18Z"/>
    <path d="M-39-18Q-13-24-9-6Q-10 6-54 0L-64-17Z" fill="#bbcfdc"/>
    <path d="M27-32 58-22 26-15Z" fill="#ffb54d"/>
    <circle cy="-35" cx="8" r="4" fill="#303e57"/>
  </g>`,
  daisy: `<g transform="rotate(-15)" stroke="#903f30" fill="#ffb230">
    <path d="M0 4C-27-84-87-44-38-1Q-62 44-10 27L0 7Q41 51 45 12L35 0C94-49 32-79 0 4Z"/>
    <path d="M-35-29-21-14M37-32 22-16" stroke="#fff1af" stroke-width="11"/>
    <path d="M0 17V-10M0-9Q-6-33-13-28M0-9Q5-33 14-30" fill="none"/>
  </g>`,
  post: `<g transform="rotate(-10)" stroke="#924836">
    <rect x="-54" y="-44" width="108" height="78" rx="6" fill="#fff5d8"/>
    <path d="M-50-38 0 2 50-38M-50 29-18-6M50 29 18-6" fill="none" stroke="#cf775a"/>
    <use href="#set-heart" transform="translate(0 -2) scale(.72)"/>
  </g>`,
  books: `<g transform="rotate(24)" stroke="#aa412b" fill="#f87339">
    <path d="M0 18-40 25-32 6-58-18-26-23-32-43-13-34 0-67 14-34 33-42 26-22 57-16 31 7 38 25Z"/>
    <path d="M0 44V-36M-22-12 0 6 22-12" fill="none"/>
  </g>`,
  pond: `<g transform="rotate(-18)" stroke="#a94327" fill="#f68a3b">
    <path d="M-22-16Q-21-47 7-41L12-20M-45-6Q-21-43 23-11L53-31Q42-6 53 18L22 3Q-18 39-45-6Z"/>
    <path d="M-13 15q18 11 28-2L-4-2Z" fill="#ffce65"/>
    <path d="M-15-20Q-5-7-10 12" fill="none" stroke="#ffefd6" stroke-width="10"/>
    <circle cx="-27" cy="-8" r="4" fill="#243b54" stroke="#243b54"/>
    <path d="M-51 17q17 14 34 6 19-11 34 3t36-3" fill="none" stroke="#79dcee" stroke-width="8"/>
  </g>`,
  sky: `<g stroke="#435c90">
    <path d="M-57-11 58-49 14 29-18 9-34 21-34-3Z" fill="#fffbd7"/>
    <path d="M-34 21V-3L58-49-14 5Z" fill="#99c8e4"/>
    <path d="M-12 3 14 29" fill="none"/>
    ${scatter('spark',[[-35,-44,.76],[44,12,.7]])}
  </g>`,
  light: `<use href="#set-sail" transform="translate(0 4) rotate(-6) scale(.95)"/>`,
  tide: `<g fill="#ef6543" stroke="#983d32">
    <path d="M-28 17Q-50 8-58 22M-20 26Q-45 17-46 32M28 17Q50 8 58 22M20 26Q45 17 46 32M-26 4Q-74-4-53-39L-41-25-29-39Q-23-10-39-7ZM26 4Q74-4 53-39L41-25 29-39Q23-10 39-7Z"/>
    <ellipse cy="7" rx="34" ry="23"/>
    <circle cx="-13" cy="-8" r="9" fill="#fff6de"/><circle cx="13" cy="-8" r="9" fill="#fff6de"/>
    <path d="M-14-8h1m25 0h1M-7 9q7 11 14 0" stroke="#6a3835" fill="none"/>
  </g>`
}

export function scenery(places) {
  const paint = { dawn, daisy, post, books, pond, sky, light, tide }
  return defs() + places.map(({ id }) => `<g id="view-${id}" stroke-linejoin="round" stroke-linecap="round">
      ${paint[id]()}
    </g>
    <g id="guest-${id}" transform="translate(480 481)" stroke-linecap="round" stroke-linejoin="round" stroke-width="5">
      <ellipse cy="34" rx="55" ry="10" fill="#954322" opacity=".32"/>
      ${guests[id]}
    </g>`).join('')
}
