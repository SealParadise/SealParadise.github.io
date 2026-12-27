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
  christmas: ['#133362', '#53b8c3', '#a9e6ef', '#5586bb', '#36749a'],
  laba: ['#663861', '#ed9a7c', '#a75753', '#743e4b', '#834e66'],
  xiaonian: ['#db5558', '#ffdc8f', '#d37a44', '#a54343', '#cb4848'],
  lichun: ['#82d3c8', '#ffefdc', '#c1e2ba', '#67be88', '#6dac8b'],
  longtaitou: ['#2f688e', '#c9ebeb', '#55beb1', '#25727c', '#448a99'],
  shangsi: ['#ffadbb', '#fff1c9', '#80d8c9', '#2198a6', '#99b977'],
  qingming: ['#85becd', '#e4f5d9', '#83c9bb', '#4c927f', '#70aba2'],
  summer: ['#42c2e3', '#f4f9d7', '#37cccb', '#1382ba', '#54b59e'],
  zhongyuan: ['#19193f', '#7974af', '#41558d', '#122343', '#393460'],
  chongyang: ['#709ad2', '#ffd696', '#e6965c', '#9c474a', '#be7459'],
  winter: ['#6a98c3', '#fff8e6', '#95c3d7', '#447697', '#46809b'],
  valentine: ['#dd526e', '#ffd4c2', '#e67c8a', '#aa4869', '#c44a69'],
  women: ['#112252', '#765faa', '#5364b6', '#21265b', '#423168'],
  april: ['#5497ce', '#ffead1', '#c6edff', '#6da3c4', '#578db8'],
  labor: ['#ef8262', '#ffdf9b', '#6caeba', '#256385', '#90636a'],
  youth: ['#468ae0', '#defaff', '#30c1db', '#2067a4', '#548ec7'],
  mother: ['#f7a9af', '#fff2c4', '#a6d78d', '#508f68', '#a2b977'],
  father: ['#fa9570', '#ffeaaf', '#56bcb6', '#155973', '#8c9275'],
  friendship: ['#57cfcb', '#fff5ba', '#60c1ca', '#2b7694', '#6fb697'],
  teacher: ['#144651', '#55a686', '#b57957', '#754832', '#215360'],
  thanks: ['#cc664c', '#ffe097', '#bf875d', '#955349', '#9b5748'],
  seal: ['#6b8cd9', '#b6f0ec', '#67cdee', '#135383', '#486ca2'],
  earth: ['#0d1c45', '#464f8f', '#326a94', '#0b254f', '#242a57'],
  books: ['#8173be', '#ffcc93', '#847cb2', '#493560', '#67527c'],
  museum: ['#347b85', '#d9d0a6', '#cd885b', '#894c36', '#317182'],
  ocean: ['#57d4dd', '#fff2b8', '#34c7c4', '#0d889f', '#44a1a1'],
  cat: ['#e78956', '#ffecaf', '#e29a63', '#bb664e', '#a46a55'],
  post: ['#529cda', '#fff2bf', '#2eb7bb', '#237d91', '#5fa0a9'],
  code: ['#142344', '#136377', '#4589ac', '#163556', '#204765'],
  halloween: ['#21184f', '#a45583', '#623569', '#231e42', '#4c295a'],
  eve: ['#19324d', '#368379', '#d26951', '#692e3b', '#243a48'],
  yushui: ['#66b6cf', '#e8f6ca', '#64c5c6', '#3f94a1', '#6da498'],
  jingzhe: ['#494776', '#ffd49e', '#acd073', '#469668', '#8272a1'],
  chunfen: ['#75c4e5', '#ffdfac', '#46c7c7', '#2778b0', '#7096b7'],
  guyu: ['#78cbb3', '#fff6bd', '#86bb69', '#32705e', '#73ab75'],
  lixia: ['#fa776a', '#ffedac', '#62bac5', '#147896', '#5b9c97'],
  xiaoman: ['#65c0cf', '#f9fab3', '#f4c050', '#dd8643', '#9fb557'],
  mangzhong: ['#659dd6', '#ffdb96', '#77d0bd', '#377ea5', '#569d77'],
  xiaoshu: ['#0f214d', '#286e7b', '#267f90', '#122954', '#125567'],
  dashu: ['#32b7de', '#fff1ae', '#3ed7da', '#2594cb', '#44a2ae'],
  liqiu: ['#95bcdf', '#fff0ba', '#f6bd60', '#ce6c35', '#cca85a'],
  chushu: ['#50b3d4', '#f7e8c0', '#64d5d4', '#1977b1', '#6299a6'],
  bailu: ['#6185b4', '#fdf5ce', '#abd3c2', '#488999', '#628c84'],
  qiufen: ['#ee9356', '#fff0a3', '#96c062', '#618456', '#ad7148'],
  hanlu: ['#3f5698', '#e39185', '#f0aa90', '#584774', '#605780'],
  shuangjiang: ['#80b4d8', '#ffebce', '#df8f69', '#9f3e40', '#a06770'],
  lidong: ['#547ead', '#eea578', '#d78958', '#944444', '#976478'],
  xiaoxue: ['#233464', '#83bada', '#d4f7ff', '#7d9ccc', '#516195'],
  daxue: ['#449acb', '#fdf5d5', '#dbf4fa', '#78b2dc', '#398398'],
  xiaohan: ['#769acc', '#ffdec4', '#c0dfee', '#719ac4', '#736ba0'],
  dahan: ['#28274d', '#ad6f86', '#eb9670', '#8c4251', '#80445d']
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

export { ink, cream, gold, red, white, fur, sky, sea, glow, repeat,
  group, at, layer, path, line, oval, dot, box, spark, star,
  heart, bloom, ripple, svg, lantern, pup, cloud, stars, lighthouse, coast,
  pine, fireworks, crescent, bubble, coin, bunting }
