// The 600 × 336 seaside scenes and the 252 × 222 postage designs share a
// small set of original drawings. All strings below are static art or numbers.
const ink = '#213f58'
const cream = '#fff5cd'
const gold = '#ffd157'
const red = '#ed4f4c'
const white = '#fffef6'
const fur = 'url(#fest-fur)'
const sky = 'url(#fest-sky)'
const sea = 'url(#fest-sea)'
const glow = 'url(#fest-glow)'
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const group = (attr, art) => `<g ${attr}>${art}</g>`
const at = (x, y, art, scale = 1, angle = 0) =>
  group(`transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"`, art)
const layer = (name, art) => group(`class="${name}"`, art)
const path = (d, fill, stroke = 'none', width = 3) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const line = (d, stroke = ink, width = 3) => path(d, 'none', stroke, width)
const oval = (x, y, rx, ry, fill, extra = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const box = (x, y, w, h, fill, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const spark = (x, y, r = 1, color = cream) => at(x, y, path('M0 -13Q2 -2 10 0Q2 2 0 13Q-2 2 -10 0Q-2 -2 0 -13', color), r)
const star = (x, y, size, fill = gold) => at(x, y, path('M0 -21L6 -7L22 -5L10 6L13 21L0 13L-13 21L-10 6L-22 -5L-6 -7Z', fill, '#fff2a8', 2), size)
const heart = (x, y, size) => at(x, y, path('M0 16C-37 -6 -12 -28 0 -9C12 -28 37 -6 0 16Z', '#ff747b', '#ffe4c7', 2), size)
const bloom = (x, y, size, fill) => at(x, y, repeat(5, i => at(0, 0, oval(0, -10, 7.5, 10, fill), 1, 72 * i)) + dot(0, 0, 5, '#fdb849'), size)
const ripple = (x, y, size) => at(x, y, line('M-46 -4Q-30 3 -14 -4T18 -4T50 -4M-18 8Q-6 13 10 8', '#edffff', 4), size)
const gradient = (id, colors) => `<linearGradient id="fest-${id}" x2="0" y2="1">${colors.map((c, i) =>
  `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`

// sky top, horizon, sea top, deep water, distant headland
const colors = {
  newyear: ['#10153e', '#5e529a', '#524c9d', '#172753', '#322b66'],
  spring: ['#ed6360', '#ffdba1', '#faad73', '#d94d45', '#da6150'],
  lantern: ['#1e234a', '#a14368', '#c55461', '#211d4a', '#46284c'],
  tree: ['#76cbdb', '#fff6c7', '#a3db9d', '#4daa9c', '#9acba6'],
  kids: ['#4fbbef', '#ffe7bf', '#5bd3d8', '#148ccb', '#65c1cc'],
  dragon: ['#67cad6', '#fff2bc', '#4dc7b4', '#12758a', '#6ab69c'],
  qixi: ['#282154', '#d07ba4', '#cb86c2', '#5d57a0', '#544383'],
  moon: ['#101b49', '#5076ac', '#397db1', '#16294c', '#293772'],
  national: ['#4599d2', '#ffe8b5', '#61c5cc', '#196992', '#69adbb'],
  christmas: ['#133362', '#53b8c3', '#a9e6ef', '#5586bb', '#36749a']
}

function svg(id, content, stamp = false) {
  const [a, b, c, d] = colors[id]
  const frame = stamp ? 'width="252" height="222" viewBox="-126 -111 252 222"' : 'viewBox="0 0 600 336" aria-hidden="true"'
  return `<svg xmlns="http://www.w3.org/2000/svg" ${frame} fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs>
${gradient('sky', [a, b])}${gradient('sea', [c, d])}
${gradient('fur', ['#fffef7', '#fffef7', '#cce4ef'])}
<radialGradient id="fest-glow"><stop stop-color="#fff5b0" stop-opacity=".88"/><stop offset="1" stop-color="#ffdc77" stop-opacity="0"/></radialGradient>
</defs>${content}</svg>`
}

function lantern(x, y, size, light = true) {
  return at(x, y, (light ? dot(0, 0, 78, glow) : '') +
    line('M0 -120V-33M0 35V65', '#f1ac3d', 4) + box(-6, 47, 12, 26, '#ff8050', 4) +
    oval(0, 0, 35, 34, '#cc3439') + oval(0, -1, 29, 32, '#f65533') +
    oval(0, 0, 17, 32, '#ff9242') + oval(0, 0, 8, 32, '#ffbc56') +
    line('M-24 -25H24M-24 25H24', '#ffc74a', 3) +
    box(-15, -37, 30, 8, gold, 3) + box(-15, 29, 30, 8, gold, 3), size)
}

function hat(id) {
  switch (id) {
    case 'christmas':
      return at(-9, -64,
        path('M-62 4Q-48 -85 60 -46Q83 -38 84 -10Q65 -27 47 -24L63 6Z', red, '#9d3645', 3) +
        line('M-34 -27Q-17 -44 13 -41', '#ff9c76', 6) +
        path('M-67 11Q-82 -4 -65 -14Q-27 -29 49 -16Q75 -10 62 12Q0 1 -67 14Z', fur, ink, 3) +
        dot(83, -9, 17, white) + dot(77, -13, 6, '#fff'), 1, -11)
    case 'spring':
      return path('M-69 -51Q-64 -106 0 -107Q62 -106 69 -51Z', red, '#932d3a', 3) +
        line('M0 -105V-70M-36 -59Q-31 -91 -8 -104M36 -59Q31 -91 8 -104', gold) +
        dot(0, -111, 12, gold) + path('M-76 -47V-67Q0 -86 76 -67V-47Q0 -62 -76 -47', '#20455b', ink) +
        dot(0, -65, 13, gold) + dot(0, -65, 7, '#fb5951')
    case 'tree':
      return at(-14, -66, path('M-49 0Q-46 -53 1 -51Q51 -50 52 0Z', '#ffce56', '#ae662e') +
        line('M-46 -13H47', '#f28345', 11) + oval(0, 0, 73, 11, '#ffdb50') + bloom(38, -10, .84, white), 1, -9)
    case 'newyear':
    case 'kids':
      return at(17, -72, path('M-32 7L-1 -74L35 7Z', '#f66875', ink) +
        path('M-22 -19L23 -24L29 -10L-27 -4ZM-10 -50L8 -52L14 -40L-17 -34Z', gold) + dot(-1, -74, 10, white), .95, 15)
    case 'dragon':
      return path('M-76 -49Q-51 -103 -10 -103Q68 -92 81 -51Q42 -65 -7 -58Q-58 -44 -76 -49', '#6fbc65', '#246c51') +
        line('M-10 -103Q-25 -85 -22 -56M-51 -57Q-40 -81 -12 -101M39 -67Q21 -91 -7 -101', '#d3e990', 4) +
        path('M-9 -98Q-37 -100 -38 -128Q-15 -127 -9 -98M-9 -98Q-8 -130 19 -119Q15 -99 -9 -98', '#9bd253', '#367154')
    case 'moon':
      return at(-58, -46, bloom(-13, -5, .8, '#ffb438') + bloom(8, -17, .65, '#ffe496') + bloom(9, 4, .63, '#f7932c'))
    case 'qixi':
      return at(50, -56, path('M-3 3Q-45 -32 -32 13Q-25 27 -3 3M0 3Q25 -39 32 -7Q38 16 0 3', '#f86788', '#b24468') + heart(0, 0, .55))
    case 'national':
      return at(-8, -58, path('M-62 -4Q-55 -53 10 -39Q53 -42 58 4Z', '#e95343', '#a52a40') +
        oval(22, 0, 61, 9, '#c72f38') + star(8, -21, .5), 1, -8)
    default: return ''
  }
}

// Origin is the nose. Leave plenty of space above the eyes for a different hat.
function pup(id, scarf, happy = false, turn = 0) {
  const eye = oval(0, 0, 10, 13, ink) + dot(-3, -5, 3.5, white) + dot(4, 4, 2, '#95cee1')
  const eyes = happy ? line('M-51 -6Q-39 -24 -27 -6M27 -6Q39 -24 51 -6', ink, 6)
    : layer('fest-eyes', at(-39, -13, eye) + at(39, -13, eye))
  const face = oval(-59, 9, 18, 10, '#ffb0a1') + oval(59, 9, 18, 10, '#ffb0a1') +
    line('M-66 6L-70 12M-56 6L-60 12M56 6L52 12M66 6L62 12', '#f18477', 2) +
    oval(0, 15, 32, 20, '#fff6e4') + eyes +
    path('M-11 -1Q0 -8 11 -1Q11 6 0 9Q-11 5 -11 -1', ink) +
    line('M0 7V11Q-8 24 -19 16M0 11Q8 24 19 16', ink, 4) +
    line('M-37 8L-70 2M-38 16L-75 20M37 8L70 2M38 16L75 20', '#41556d', 2)
  const profile = turn && group('transform="scale(' + turn + ' 1)"',
    oval(18, 6, 20, 11, '#ffb0a1') + line('M10 3L6 9M20 3L16 9', '#f18477', 2) +
    oval(64, 12, 25, 16, '#fff6e4') + line('M24 -9Q37 -29 54 -10', ink, 6) +
    path('M73 -3Q88 -11 95 -5Q98 1 84 9Q75 5 73 -3', ink) +
    line('M84 6Q81 22 65 13', ink, 4) + line('M52 9L2 -1M52 16L6 22', ink, 2))
  return path('M-90 35C-105 -31 -72 -84 -2 -83C71 -85 103 -33 91 34Q130 112 32 119Q-140 134 -90 35Z', fur, ink, 4) +
    path('M-84 26Q-74 55 4 58Q72 58 87 20Q89 64 21 77Q-75 78 -84 26', '#c4dce9') +
    (scarf ? path('M38 58Q77 88 110 75L113 95Q75 115 36 81', scarf, ink) +
      path('M-87 28Q-7 74 87 28Q103 43 89 56Q5 101 -88 57Q-101 39 -87 28Z', scarf, ink) +
      line('M26 54L33 76M37 51L45 73', cream, 5) : '') +
    at(-64, 86, oval(0, 0, 19, 39, fur, `stroke="${ink}" stroke-width="3"`), 1, -58) +
    at(64, 86, oval(0, 0, 19, 39, fur, `stroke="${ink}" stroke-width="3"`), 1, 58) +
    (turn ? layer('fest-front', face) + layer('fest-profile', profile) : face) +
    hat(id)
}

function cloud(x, y, s) {
  return at(x, y, path('M-68 4Q-71 -7 -48 -11Q-35 -39 -10 -21Q14 -57 37 -19Q58 -23 64 -5Q95 -3 76 6Q10 11 -68 4', '#fff9e1') +
    line('M-35 16H22M37 15H55', '#fff9e1', 4), s)
}
function stars(n) {
  return repeat(n, i => dot((i * 379 + 27) % 599, (i * i * 41 + 18) % 209, .7 + (i % 3) * .55, '#fffde4b0')) +
    layer('fest-twinkle', repeat(10, i => spark((i * 223 + 39) % 583, (i * 41 + 65) % 179, .31 + i % 3 * .16)))
}
function lighthouse(x, y, scale) {
  return at(x, y, path('M-17 0L-9 -64H10L17 0Z', '#fff1d3') +
    path('M-14 -17L-12 -34H13L15 -17Z', red) + box(-14,-70,28,9,ink,2) +
    box(-9,-86,18,16,gold) + path('M-16 -86L0 -101L16 -86Z', '#eb5252') +
    line('M0 -87V-69M0 -44V-50',ink,3) + dot(0,-76,38,glow), scale)
}

function coast(id, night = false) {
  const headland = colors[id][4]
  return box(0, 0, 600, 340, sky) + (night ? stars(72) :
    layer('fest-clouds', cloud(80, 92, .66) + cloud(496, 70, 1.12) + cloud(350, 113, .53))) +
    path('M0 207Q70 150 149 186T269 202Q317 168 404 199Q482 184 511 166T600 151V240H0Z', headland) +
    path('M0 176Q43 152 113 203Q140 192 200 217L400 224Q552 158 600 195V254H0Z', '#17466d55') +
    box(0, 218, 600, 130, sea) +
    repeat(31, i => box((i * 137 + 12) % 590, 223 + (i * 31) % 114, (i % 5 + 1) * 9, 2 + i % 2, '#ddffff65', 2)) +
    path('M0 215Q91 226 196 218T432 219T600 215V224Q467 229 251 223T0 221', '#fff7dd4d')
}

function pine(x, y, scale, snowy = false) {
  return at(x, y, box(-9,-48,18,56,'#70474b') + repeat(3, i =>
    at(0, -14 - 43 * i, path('M0 -106Q-29 -48 -85 -15Q0 16 85 -15Q34 -41 0 -106Z', ['#125a58','#197461','#29896c'][i]) +
      (snowy ? path('M-85 -15Q-67 -26 -50 -41Q-52 -23 -32 -29Q-15 -13 3 -25Q27 -19 43 -31Q58 -24 54 -39L85 -15Q71 -5 57 -10Q47 1 25 -5Q-4 9 -29 -3Q-53 3 -59 -10Q-81 -7 -85 -15', '#e5faff') : ''),
    1 - .18 * i)), scale)
}
function fireworks(x, y, r, color) {
  return at(x, y, repeat(15, i => at(0, 0, line('M0 -30L0 -50', color, 3) + dot(0, -59, 2.7, cream) +
    dot(0, -17, 2.5, '#ffb8c6'), i % 2 ? .78 : 1, i * 24)) + star(0, 0, .6), r)
}
function crescent(x, y, r) {
  return at(x, y, dot(0, 0, 66, glow) + path('M17 -35A39 39 0 1 0 34 19Q-12 16 17 -35', '#fff3b0'), r)
}
function bubble(x, y, s, charm) {
  return at(x, y, dot(0, 0, 45, '#fffbff38') + oval(0, 0, 45, 45, 'none', 'stroke="#eeffff" stroke-width="3"') +
    line('M-37 11Q-27 42 9 39','#ffb8da',5) + line('M-6 38Q23 44 35 18','#ffeb91',4) +
    line('M-34 -12Q-31 -24 -19 -31','#fff',7) + dot(-10,-35,3.4,'#fff') + charm, s)
}
function coin(x, y, s) {
  return at(x, y, dot(0,0,17,'#ee9932')+dot(0,-3,16,gold)+dot(0,-3,12,'#ffb533')+
    box(-5,-8,10,10,'#b3692a',2)+line('M-11 -12L-7 -14',cream,3),s)
}
function bunting() {
  return line('M-15 10Q160 136 341 -5M330 7Q496 110 628 4', '#ffdfac', 2) +
    repeat(13, i => {
      const x = i < 7 ? i * 44 + 16 : (i - 7) * 44 + 366
      const u = (x - (i < 7 ? 163 : 486)) / 170
      return at(x, (i < 7 ? 68 : 55) - 54 * u * u, path('M-14 -2L0 29L14 -2Z', [red,gold,cream][i%3]), 1, -27*u)
    })
}

const scarves = { newyear: '#ec5564', spring: '#f34849', lantern: '#ff924a', tree: '#68ad56', kids: '#49b0d0', dragon: '#169787', qixi: '#f67898', moon: '#ffb545', national: '#e7373d', christmas: '#db3b49' }

export function festivalStamp(id) {
  const extras = {
    newyear: fireworks(-77, -52, .74, '#ffc755') + fireworks(88, -29, .72, '#ffacb7'),
    spring: lantern(-93, -29, .62) + lantern(91, -62, .74),
    lantern: lantern(-89, -40, .81) + lantern(84, -60, .92) + lantern(37, -96, .58),
    tree: bloom(-86,-54,1.45,'#ffacb3') + bloom(95,5,1.29,'#ff8a97') + bloom(55,-68,.91,white),
    kids: bubble(-80, -44, .75, heart(0, 0, 1)) + bubble(88, -11, .68, star(0,0,.9)),
    dragon: cloud(-84, -61, .51) + cloud(76, -65, .55) + ripple(-107, -9, .53),
    qixi: stars(5) + heart(75, -58, 1.54) + star(-65,-62,.82),
    moon: dot(37, -33, 92, glow) + dot(37, -33, 60, '#ffe49e') + cloud(-74,-51,.65),
    national: lighthouse(-91, 11, 1.08) + dot(73,-50,33,'#ff7758'),
    christmas: pine(85,18,.64,true) + star(85,-91,.52) + pine(-93,19,.37,true)
  }
  const size = ['lantern','moon','qixi'].includes(id) ? .89 : .8
  return svg(id, box(-126,-111,252,222,sky) + box(-126,24,252,87,sea) +
    extras[id] + spark(-100,4,.72) + spark(97,27,.82) + spark(29,-86,.6) +
    at(0,33,pup(id,scarves[id],id==='tree' || id==='kids'),size,-6) +
    path('M-132 93Q-102 80 -71 93T-2 91T68 93T129 92V115H-132',id==='christmas'?'#f0fcff':'#bdedfa') +
    ripple(-77,95,.56) + ripple(57,95,.71), true) + '\n'
}

function winter() {
  const lamps = repeat(3, i => layer('fest-bulbs fest-step-' + (i + 1),
    at(190, 111 + i * 57, line('M-45 -7Q-1 26 45 -7', '#ffe7a4', 2.3) +
      repeat(5 + i, j => {
        const t = j / (4 + i)
        return at(90 * t - 45, 10 - 67 * (t-.5)**2,
          dot(0,0,17,glow) + dot(0,0,5.6,['#ff8278','#ffef88','#92ffff'][j%3]) + dot(-1,-1,2,'#fff'))
      }), 1 + i * .4)))
  function parcel(x, y, s, color, ribbon) {
    return at(x, y, box(-28,-40,56,43,color,4) + box(-32,-47,64,14,color,3) +
      box(-5,-47,10,50,ribbon) + line('M0 -49C-44 -71 -11 -83 0 -49C6 -84 43 -67 0 -49', ribbon, 6), s)
  }
  return coast('christmas', true) + crescent(463,67,.74) +
    path('M0 233Q90 178 203 231T410 216Q548 166 630 187V340H0Z', '#c6e2f5') +
    repeat(6, i => pine([8,61,305,345,541,590][i], 224-i*4, [.76,.47,.33,.46,.65,.95][i],true)) +
    path('M0 232Q143 274 330 226Q500 215 610 247V337H0Z','#effaff') +
    oval(190, 282, 120, 13, '#c1d9ef') + pine(190,279,1.33,true) + lamps +
    layer('fest-topper', dot(190,55,55,glow) + star(190,55,1.17)) +
    layer('fest-visitor', at(81,221,pup('', '#3b99ae', true),.43,-13)) +
    parcel(62,304,1.03,'#f36056','#ffeeb6') + parcel(131,310,.8,'#efa42e',cream) +
    oval(398,303,116,11,'#c6e3f4') + at(405,194,pup('christmas',red),.95,-7) +
    parcel(520,301,.93,'#ed576c','#ffdc7b') +
    path('M0 318Q92 299 212 316T420 316T620 306V340H0Z','#fffef8') +
    layer('fest-snow',repeat(37,i=>dot((i*173)%598,(i*i*23+41)%330,1.6+i%3,'#fff9eecc')))
}

function spring() {
  return coast('spring') + dot(300,168,206,glow) + cloud(500,128,.65) +
    repeat(4, i => lantern([78,168,432,522][i],[100,53,53,100][i],[1.3,.7,.7,1.3][i])) +
    path('M0 272Q128 239 278 276T609 231V340H0Z','#fff2cf') +
    repeat(2, j => at(j?523:78,243,box(-31,34,62,37,'#cd4637',6)+
      line('M0 32V-30','#654535',8)+dot(0,-9,55,'#25745c')+dot(-18,-22,37,'#369460')+
      repeat(7, i=>dot([2,-24,31,26,-33,1,6][i],[-49,-28,-32,-5,2,14,-13][i],11,'#ffad27')))) +
    at(300,148,pup('spring',red),1.2) +
    at(300,260,layer('fest-fu',
      path('M0 -71L73 0L0 71L-73 0Z','#db333c','#fcba41',5) +
      path('M0 -61L62 0L0 61L-62 0Z','#ea423a','#ffda79',2) +
      '<text x="0" y="21" font-size="57" font-weight="900" font-family="STKaiti,KaiTi,serif" fill="#ffe48b" text-anchor="middle">福</text>')) +
    layer('fest-reveal',coin(165,210,1)+coin(421,184,.84)+coin(469,214,.69)+spark(208,102,1.2)+spark(393,104,1.3))
}

function lanterns() {
  return coast('lantern', true) + dot(307,87,44,'#ffe8a5') +
    repeat(2,j=>at(j?500:10,220,
      box(-40,-41,140,43,'#2d2941') + path('M-58 -36Q-31 -37 30 -85Q78 -48 119 -42Q74 -27 -58 -36','#1f2a40') +
      repeat(5,i=>box(-27+i*25,-27,13,18,i%2 ? '#ffcc61':'#ff7b46',3)))) +
    layer('fest-lights',repeat(8,i=>lantern(22+80*i, 66 + 34*Math.sin(i*.9),.55+i%2*.2))) +
    layer('fest-reveal',repeat(10,i=>lantern(20+i*61,167-i%4*37,.18+i%3*.07))) +
    oval(300,328,207,18,'#302753') + at(300,219,pup('lantern','#d53a5d'),.99) +
    at(300,266,repeat(5,i=>dot(-52+i*26,5-i%2*10,24,white)) +
      path('M-85 0H85Q74 60 0 60Q-74 60 -85 0Z','#ffddb0','#bd5545',4) +
      line('M-74 20Q0 31 74 20',red,7) + bloom(0,34,.84,red))
}

function orchard() {
  const blossoms = repeat(10, i => at([79,120,164,218,251,118,163,205,164,78][i],
    [130,96,70,94,130,140,112,145,148,99][i],
    dot(0,0,37,i%2?'#fc95a6':'#ffaeba') + bloom(-10,8,.78,'#ffe8ce') + bloom(14,-10,.65,'#ffd6cf')))
  return coast('tree') + dot(361,68,37,'#ffe899') +
    path('M0 220Q152 138 333 217T610 177V340H0Z','#79be7a') +
    path('M0 239Q289 208 600 258V340H0Z','#c8df84') +
    repeat(14, i=>bloom((i*91+26)%597,252+(i*41)%90,.37+i%3*.17,i%2?white:gold)) +
    oval(172,291,73,13,'#a97550') +
    at(172,280, layer('fest-sapling',
      path('M-18 4Q2 -44 -12 -132Q-43 -148 -61 -198Q-40 -153 -6 -150L-2 -198L7 -160Q36 -170 65 -201Q35 -157 9 -146Q-1 -40 19 6','#87553e') +
      path('M-10 -82Q-77 -75 -85 -145Q-14 -150 -10 -82M5 -103Q87 -91 95 -156Q29 -182 5 -103','#498656') +
      line('M-73 -133L-6 -75M7 -96L76 -143','#c8ed7b',4))) +
    layer('fest-crown', blossoms + at(242,100,dot(0,0,14,ink)+oval(2,10,11,9,cream)+dot(6,-3,2,white)+path('M14 -3L23 1L13 4',gold))) +
    at(449,196,pup('tree','#5daf70',true),.89,7) +
    at(347,241,layer('fest-can',
      path('M-35 -2L-111 -12L-113 -32L-35 -18', '#4394b7',ink) + box(-120,-39,12,34,'#ffb44f',4) +
      line('M26 -19Q83 -41 52 14L27 19',ink,10)+line('M26 -19Q83 -41 52 14L27 19','#4bbaca',6) +
      box(-43,-29,81,67,'#4ab7c8',12) + bloom(-5,5,1.05,white))) +
    layer('fest-drips',repeat(5,i=>at(216-i*6,247+i%2*11,
      path('M0 -8Q-10 6 0 6Q10 6 0 -8','#369ddd')+dot(-1,2,1.5,'#e1fbff'),.83,32)))
}

function childhood() {
  return coast('kids') +
    layer('fest-rainbow',repeat(6, i=>line(`M${35+i*13} 252A${258-i*13} ${236-i*13} 0 0 1 ${551-i*13} 252`,
      ['#fe8383','#ffaf62','#ffe275','#82d88d','#67d8fc','#a998e9'][i],14))) +
    cloud(501,194,.85) + cloud(69,171,.96) + lighthouse(563,175,.64) +
    at(300,240,pup('kids','#36abce',true),.92,5) +
    layer('fest-wand',line('M213 266L168 207', '#fc736c',9) +
      oval(147,184,30,31,'#fff4', 'stroke="#fe7450" stroke-width="9"')) +
    path('M0 305Q62 283 147 304T289 306T433 301T610 296V344H0Z','#35accd') +
    ripple(245,317,.8)+ripple(470,313,.8)+ripple(39,310,.68) +
    [[102,125,heart(0,0,1.37)],[303,78,star(0,0,1.15)],[483,151,bloom(0,0,1.45,'#ff9faf')]].map(
      ([x,y,charm],i)=>at(x,y,layer('fest-pop-'+i,bubble(0,0,1.11,charm)))).join('')
}

function riceBoat() {
  const dragon = path('M-106 -9Q-145 -30 -115 -76L-139 -73L-154 -51L-144 -26Q-123 41 -8 43Q91 47 112 -15L135 -6L111 -63L74 -21Q-3 1 -106 -9Z',
    '#49aa74','#254f54',4) +
    path('M-126 -6Q0 33 101 -11Q60 56 -46 38Q-108 32 -126 -6', '#f0b046','#ac5a31',3) +
    repeat(6,i=>at(-92+i*29,6+10*Math.sin(i*.5),path('M0 0Q13 26 27 1Z',i%2?red:'#f57238'))) +
    at(119,-56,line('M-10 -23L-32 -48M-19 -31L-35 -30',gold,8)+
      path('M-21 11Q-49 -2 -32 -26L-43 -42Q-12 -29 6 -32Q32 -34 32 -7L51 -2Q59 18 42 21H7Z','#52b977',ink,3) +
      path('M11 22Q22 39 50 24L45 38Q18 57 3 27',red, ink,2)+oval(10,-12,11,13,white)+dot(14,-12,6,ink)+
      dot(46,5,4,ink) + line('M30 12Q67 -24 76 3T88 -1',gold,4)+line('M27 26L31 31L36 24',white,5))
  return coast('dragon') + dot(268,83,40,'#ffe999') +
    repeat(3,i=>at([57,340,527][i],171-i%2*28,box(-20,-15,40,44,'#fff1c5')+path('M-48 -7L0 -43L48 -7', '#24726b')+
      line('M0 1V29','#6b5344',9)+path('M-49 -8Q-7 -25 50 -8Q-21 0 -49 -8',ink))) +
    path('M0 208Q131 154 212 209T500 184L600 183V228H0Z','#408b74') +
    at(540,200,line('M0 0V-118',ink,6)+path('M0 -118L-79 -104L0 -75',red)+star(-26,-99,.51)) +
    layer('fest-boat', at(136,249,
      ripple(-87,23,.86)+at(-18,-71,pup('dragon','#ff7649'),.76,-5)+dragon+
      at(-31,-18,layer('fest-oar',line('M-5 -24L-38 48','#8a4c33',8)+path('M-43 27L-60 62Q-54 76 -35 72L-25 35','#f6963f',ink)),1,0) +
      ripple(13,45,.92)+ripple(117,20,.56),.78)) +
    layer('fest-reveal', at(401,78,path('M-38 17Q-14 -50 6 -35L44 17Q40 43 -23 35Q-45 34 -38 17','#79ab48',ink)+
      path('M-38 20L13 -26L39 13L-9 34','#318664')+line('M-18 -16L22 31M-26 6L17 39',cream,4)+spark(52,22)))
}

function bridge() {
  return coast('qixi',true) + crescent(301,76,.84) +
    layer('fest-arch',path('M72 278Q300 -34 528 278Q300 32 72 278','#f4cad0')+
      line('M72 277Q300 -39 528 277','#f78394',5)+
      repeat(8,i=>at(134+i*46,88+1.92*(i-3.5)**2,
        path('M0 0Q-16 -23 -32 -15Q-14 -11 3 12Q12 -5 30 -7Q12 -19 0 0','#233859')+
        line('M-9 -4L0 4L8 0',cream,3),.57,i%2?12:-14))) +
    layer('fest-west', at(96,198,pup('', '#448fc7',false,1),.66,9)+cloud(89,270,1.45)) +
    layer('fest-east', at(504,198,pup('qixi', '#ed6c91',false,-1),.66,-9)+cloud(511,270,1.45)) +
    layer('fest-reveal',heart(300,114,1.06)+spark(334,106,.64)+spark(261,112,.52)) +
    [142,458].map((x,i)=>at(x,87,layer('fest-gem fest-gem-'+i,dot(0,0,58,glow)+star(0,0,1.62,i?'#ffb0ab':gold)))).join('') +
    cloud(268,325,1.64)+cloud(421,341,1.84)+cloud(62,328,1.51)
}

function fullMoon() {
  return coast('moon',true) +
    '<defs><clipPath id="fest-disc"><circle cx="190" cy="133" r="92"/></clipPath></defs>' +
    dot(190,133,140,glow) + dot(190,133,92,'#ffebac') +
    group('clip-path="url(#fest-disc)"',dot(146,79,25,'#ffdea1')+dot(205,179,41,'#ffe3a5') +
      layer('fest-shadow',dot(159,116,98,'#264576'))) +
    layer('fest-reveal',at(194,149,
      at(-20,-28,oval(0,0,10,32,white),1,-17)+at(5,-31,oval(0,0,10,34,white),1,6)+
      oval(0,5,37,31,white)+dot(-14,0,4,ink)+dot(12,0,4,ink)+heart(0,7,.23)+oval(-23,8,7,4,'#ffae9a')+oval(22,8,7,4,'#ffae9a')))+
    repeat(9,i=>box(191 - i%3*22,226+11*i,31+17*(i%4),3,'#ffe6a688',2))+
    line('M610 -20Q543 21 461 36L364 31M520 23L491 72L425 104','#402b52',8)+
    repeat(12,i=>bloom(371+i*19,35+Math.sin(i*2.8)*16,.5+(i%4)*.24, i%2?gold:'#ffac4a')) +
    bloom(460,86,1,gold)+bloom(487,78,.77,'#f79a38')+
    path('M247 336L300 300L456 270L600 290V336Z','#283761') +
    at(431,198,pup('moon','#f49842',true),.97,-5)+
    at(431,286,repeat(12,i=>at(0,0,dot(0,28,11,'#bc592a'),1,30*i))+dot(0,0,31,'#f4a338')+dot(0,0,24,'#df7833')+bloom(0,0,.93,gold)) +
    lantern(551,108,.63)
}

function panorama() {
  const view = coast('national') + dot(324,81,44,'#ff8556') +
    path('M0 234L129 79L189 143L256 96L369 193L470 95L610 209V247H0Z','#48888a')+
    path('M0 206Q80 100 156 159T351 185Q490 80 633 182V225H0Z','#277670') +
    line('M-22 192C133 41 211 256 333 156S473 184 632 134','#b47145',24) +
    line('M-22 184C133 33 211 248 333 148S473 176 632 126','#ffdb97',9) +
    repeat(4,i=>at([86,238,378,531][i],[136,187,122,153][i],
      path('M-21 11L-17 -29H17L21 11Z','#ad6341')+
      box(-19,-33,38,6,'#f5c688')+box(-14,-50,28,17,'#db9263')+
      path('M-28 -47L0 -62L28 -47Z','#794544')+line('M-6 -21V-14M6 -21V-14',ink,4),.87)) +
    bunting() + at(297,252,pup('national','#f1533d'),.63,-5) +
    path('M218 294H391Q353 339 249 325Z','#bb382f') + line('M218 294H391',gold,7)+ripple(300,320,1.2) +
    repeat(2,i=>at(i?498:80,i?252:276,
      path('M0 -58L-35 -3H0ZM6 -38L27 -3H6Z',i?cream:'#e7453c')+path('M-45 1H37L19 13H-31Z',ink)+ripple(0,15,.6),.86))
  return `<defs><g id="fest-panorama">${view}</g>${repeat(3,i=>`<clipPath id="fest-tile-${i}">${box(i*200-1,0,202,336,white)}</clipPath>`)}</defs>`+
    repeat(3,i=>group(`clip-path="url(#fest-tile-${i})"`, layer('fest-piece fest-piece-'+i,'<use href="#fest-panorama"/>'))) +
    layer('fest-seams',line('M200 0V336M400 0V336','#fff7ed',5))
}

function newYear() {
  return coast('newyear',true) + lighthouse(536,183,.68) + fireworks(67,106,.46,'#ff8e8c') +
    fireworks(476,77,.58,'#9de8ff') + path('M270 336Q300 302 422 270Q515 246 627 287V340Z','#283961') +
    at(445,237,pup('newyear',red,true),.82,-9) +
    layer('fest-reveal', repeat(3,i=>fireworks([95,354,555][i],[170,76,210][i],[.77,.9,.55][i],['#ff8581','#9ce3fe',gold][i])) +
      at(214,134, line('M-79 16Q-79 -61 -2 -66Q73 -68 79 14Q80 61 0 61Q-80 61 -79 16Z',gold,3.5) +
        line('M-44 -9Q-35 -21 -26 -9M26 -9Q35 -21 44 -9M-11 2H11L0 9Z M0 9Q-4 21 -19 18M0 9Q4 21 19 18M-41 10L-96 4M-42 19L-99 26M41 10L96 4M42 19L99 26',cream,4) +
        repeat(38,i=>at(0,0,dot(0,94+i%3*8,2.5,i%2?gold:cream),1,i*360/38)))) +
    repeat(9,i=>box(184+i%3*16,226+11*i,59+8*(i%4),3,'#ffe49788',2))
}

const scenes = { newyear: newYear, spring, lantern: lanterns, tree: orchard, kids: childhood, dragon: riceBoat, qixi: bridge, moon: fullMoon, national: panorama, christmas: winter }

export function festivalScene(id) {
  return svg(id, scenes[id]())
}
