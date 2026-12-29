// An imaginary sunrise on the cape. Every frame is a function of a single
// dial, so dragging back to an earlier moment restores the exact same scene.
const W = 1200, H = 740, horizon = 434
const tau = Math.PI * 2
const limit = value => Math.max(0, Math.min(1, value))
const mix = (a, b, t) => a + (b - a) * t
const fade = (t, a, b) => {
  const p = limit((t - a) / (b - a))
  return p * p * (3 - 2 * p)
}
const noise = i => Math.abs(Math.sin(i * 127.1 + 13.1) * 41753.5453) % 1

// Key colours at midnight, blue hour, first light, sunrise and morning.
const palette = {
  zenith: '071639 172657 42558c 5796c6 499cd6',
  sky: '183669 565485 bc809a f0bac0 98dafa',
  edge: '597ea6 eb938c ffad67 ffd18a ffe8ba',
  glow: '689ac7 ffaf86 ffd66b ffe599 fff9c9',
  cloud: '142c56 443f71 a06188 ee9990 f9ebdb',
  silver: '27477b a16386 ff996b ffd195 fff9dd',
  peaks: '274570 6b5d8a a56c88 bc8991 81acc1',
  hills: '1b345b 453f6a 695479 93728a 6088a4',
  cliffs: '122746 24284c 3c3a64 4a556c 376577',
  sea: '21436f 7d6889 e58982 f8b28f a2dfed',
  bay: '0e305b 354571 5c658e 5884a0 4799c0',
  shore: '041c3a 19274a 2f3f62 2e5c7a 177593',
  foam: '6292be 997c9e fbb09c ffbda3 d2f4f8',
  stone: '0d203d 222644 3a3558 425471 31576a',
  crease: '081733 141c32 252644 303c56 203d55',
  rock: '163154 392e4b 62405a 855d63 826f70',
  sunlit: '28446b 58405e b45e59 df9861 e5b373',
  grass: '09263c 162e40 303d47 3c5545 447a53',
  bush: '081d32 192339 303146 334744 275b4b',
  tuft: '113c49 273b43 555a40 728549 84ae54',
  sprig: '325263 6c5952 c38449 e9b847 ffd467',
  wall: '284368 665976 a8878e d7c6b7 fdf7e9',
  dawn: '50719f ac879b f2a989 ffd180 ffe7a7',
  ruby: '4a2740 712f43 c6443e d7553a dc4b35',
  fur: '6383ad b2a2b7 efc2b1 fde4bc fff9eb',
  shadow: '1b355d 38385e 5a536c 86829a 8aa9c6',
  scarf: '701e39 9a2c3f d54835 e44c31 ec3e29'
}
for (const key in palette) {
  palette[key] = palette[key].split(' ').map(hex => hex.match(/../g).map(value => parseInt(value, 16)))
}
function colours(t) {
  const n = Math.min(3, Math.floor(t * 4)), p = t * 4 - n
  const out = {}
  for (const key in palette) {
    const a = palette[key][n], b = palette[key][n + 1]
    out[key] = '#' + a.map((v, i) => Math.round(mix(v, b[i], p)).toString(16).padStart(2,'0')).join('')
  }
  return out
}

const paths = new Map()
function fixed(d) {
  if (!paths.has(d)) paths.set(d, new Path2D(d))
  return paths.get(d)
}
function brush(c) {
  function path(d, fill, stroke, width = 2) {
    const p = typeof d === 'string' ? fixed(d) : d
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p) }
  }
  function line(x, y, u, v, color, width = 1) {
    c.strokeStyle = color
    c.lineWidth = width
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.stroke()
  }
  function disk(x, y, r, fill, ry = r) {
    c.fillStyle = fill
    c.beginPath()
    c.ellipse(x, y, r, ry, 0, 0, tau)
    c.fill()
  }
  function gradient(a, b, x, y, ...stops) {
    const g = c.createLinearGradient(a, b, x, y)
    stops.forEach(([at, color]) => g.addColorStop(at, color))
    return g
  }
  function halo(x, y, r, color) {
    const g = c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0, color)
    g.addColorStop(1, color.slice(0,7) + '00')
    c.fillStyle = g
    c.fillRect(x-r,y-r,r*2,r*2)
  }
  return { c, path, line, disk, gradient, halo }
}

function cloud(b, x, y, w, h, p, alpha) {
  const {c, path} = b
  c.save()
  c.translate(x, y)
  c.scale(w / 300, h / 100)
  c.globalAlpha = alpha
  path('M-35 88Q-13 71 23 73Q35 54 68 58Q84 37 111 43Q145 -5 180 23Q200 11 222 43Q258 38 269 65Q301 66 341 82Q224 78 180 91L100 95Z',p.cloud)
  path('M-35 88Q-7 77 47 85Q73 71 109 78Q124 58 146 74Q187 56 209 75Q272 68 341 82L223 87L150 98L40 91Z',p.silver)
  c.globalAlpha = alpha * .64
  path('M8 102Q78 95 152 103L47 107ZM155 112Q220 99 302 108Z', p.silver)
  c.restore()
}

function heavens(b, t, p, sun) {
  const {c, line, disk, gradient, halo} = b
  c.fillStyle = gradient(0,0,0,horizon,[0,p.zenith],[.60,p.sky],[1,p.edge])
  c.fillRect(0,0,W,horizon)
  const night = 1 - fade(t,.06,.49)
  if (night) {
    c.fillStyle = '#fffbec'
    for (let i=0; i<292; i++) {
      const x = noise(3*i)*W, y = noise(3*i+1)*380
      const r = .6 + 1.65 * noise(3*i+2) ** 3
      c.globalAlpha = night * (.65 + .32 * Math.sin(i + t*21))
      c.fillRect(x-r*.5, y-r*.5, r, r)
      if (r > 2.1 && y < 310) {
        line(x-4, y, x+4, y, '#d6f2ff', 1.2)
        line(x, y-6, x, y+6, '#d6f2ff', 1.2)
      }
    }
    c.globalAlpha = night
    const x = 865 + 176*t, y = 110 + 441*t
    halo(x,y,142,'#80bcff55')
    halo(x,y,68,'#ffebbb73')
    disk(x,y,35,'#fff3c9')
    for (let i=0; i<19; i++) {
      const a = noise(i)*tau, r = noise(i+98)*28
      disk(x + r*Math.cos(a), y + r*Math.sin(a), noise(i+25)*5 + 1, '#efcc9b66')
    }
    c.globalAlpha = 1
  }
  const {x, y} = sun
  c.globalAlpha = fade(t,.03,.38)
  halo(x,y,535,p.glow+'ad')
  halo(x,y,273,'#ffb849b0')
  halo(x,y,145,'#ffdc69bf')
  halo(x,y,92,'#fff8bccc')
  c.globalAlpha = 1

  cloud(b, -30+68*t, 33, 370, 113, p,.38)
  cloud(b, 940+37*t, 159, 325, 83, p,.72)
  cloud(b, 307+56*t, 218, 232, 39, p,.6)
  cloud(b, 85+47*t, 249, 336, 63, p,.86)
  disk(x,y,62,t < .6 ? '#fff6bc' : '#fffade')
  halo(x,y,111,'#fff9c4b3')
  cloud(b, 510+76*t, 315, 173, 18, p,.55)
  cloud(b, 785+50*t, 272, 228, 30, p,.45)
  cloud(b, 705+30*t, 339, 275, 37, p,.52)
  cloud(b, -51+24*t, 296, 314, 84, p,.87)
  for (let i=0; i<25; i++) {
    const u = noise(i+320)*W, v = 176+noise(i+41)*221
    line(u-t*32,v,u+noise(i+755)*91,v,p.silver+'74',1+noise(i)*3)
  }
}

function distantCoast(b, t, p) {
  const {path, c} = b
  path('M0 307L76 302 110 317 151 309 207 339 254 336 305 357 323 354 368 372 411 364 449 374 472 391 529 411 589 424 614 436H0ZM825 435L880 422 904 404 933 407 981 389 1013 390 1059 364 1077 368 1101 351 1178 339 1200 322V437Z',p.peaks)
  path('M0 349L43 336 96 350 148 376 243 367 297 376 331 391 357 388 387 398 410 401 431 414 497 420 546 435H0ZM974 436L1011 411 1044 413 1072 393 1102 389 1165 359 1200 375V435Z',p.hills)
  path('M832 437L866 430 892 432 923 421 945 418 963 420 1003 435ZM1047 436L1084 409 1123 403 1150 383 1200 378V438Z',p.cliffs)
  c.save()
  for (let i=0; i<56; i++) {
    const x = 1050 + noise(i+83)*154
    fir(b,x,429 - (x-1050)*.32, 9+noise(i+19)*21,p.cliffs)
  }
  c.fillStyle = '#ffdd96'
  for (let i=0; i<62; i++) {
    const x = noise(i+24)*137
    c.globalAlpha = (1-fade(t,.2,.55)) * (.33+.66*noise(i+103))
    c.fillRect(329+x,406+x*.17+noise(i+51)*9,3,1.6)
    c.fillRect(1053+x,430-x*.09-noise(i+39)*13,3,1.8)
  }
  c.restore()
}

// Distant ripples are fine and horizontal. The closer the water, the farther
// apart the wave fronts, and the longer the broken reflections of the lights.
function water(b, t, p, sun) {
  const {c, path, gradient, line} = b
  c.fillStyle = gradient(0,horizon,0,H,[0,p.sea],[.38,p.bay],[1,p.shore])
  c.fillRect(0,horizon,W,H-horizon)
  line(0,horizon,W,horizon,p.silver+'94',1.6)
  const night = 1-fade(t,.08,.54), light = fade(t,.17,.48)
  function reflection(x, start, power, strength) {
    c.save()
    c.globalAlpha = power
    const g = gradient(x-190,start,x+190,start,
      [0,'#efbd6900'],[.35,'#ffc67644'],[.5,'#fff298b0'],[.65,'#ffc67644'],[1,'#efbd6900'])
    c.fillStyle = g
    c.fillRect(x-190,start,380,H-start)
    for (let i=0; i<155; i++) {
      const z = noise(i+79)**2
      const phase = i*15 + t*32
      const y = start + (H-start)*z + 1.5 + Math.sin(phase)*z*3
      const reach = (45 + z*115)*strength
      const u = x + (noise(i+121)+noise(i+993)-1)*reach + Math.sin(phase+2)*(4+z*14)
      const w = (3 + 48*noise(i+450))*(.7+z)
      c.globalAlpha = power * (.68+.25*Math.sin(phase))*(1-z*.65)
      line(u-w*.5,y,u+w*.5,y,i%4?'#fffbcc':'#ffc468',1 + z*6)
    }
    c.restore()
  }
  for (let i=0; i<535; i++) {
    const z = noise(i+92)**2, phase = noise(i+196)*tau+t*(9+noise(i)*19)
    const u = noise(i+403)*W - 44 + Math.sin(phase)*(3+z*9)
    const v = horizon + 2 + z * (H-horizon) + Math.cos(phase)*z*4
    const w = (12 + noise(i+114)*86)*(.28+z*1.7)
    c.globalAlpha = .16+noise(i+49)*.35
    line(u,v,u+w,v,i%3 ? p.foam : p.shore, .86+z*4)
  }
  c.globalAlpha = 1
  if (night) reflection(865+176*t, horizon, night*.58,.54)
  if (light) reflection(sun.x,horizon, light,.98)
  if (night) reflection(201,489,night*.68,.64)
  // Slivers of reflected cliff.
  path('M0 499H422L331 519H271L301 525L90 550L181 556L0 573Z',p.stone+'55')
  path('M0 540L59 530 172 537 62 544 117 555 0 556Z',p.crease+'99')
  path('M0 685Q54 673 95 680T184 691M80 665Q126 657 166 666T242 674M291 605Q352 615 376 607',null,p.foam+'77',3)
}

function fir(b, x, y, size, color) {
  const {c, path} = b
  c.save()
  c.translate(x,y)
  c.scale(size/60,size/60)
  path('M-2 0V-9L-21-7L-13-14L-17-14L-7-24L-15-22L-8-32L-10-31L-4-41L-7-40L0-60L7-40L4-41L10-31L8-32L15-22L7-24L17-14L13-14L21-7L2-9V0Z',color)
  c.restore()
}

function cape(b, t, p) {
  const {c, path, line, disk, gradient, halo} = b
  // The row of firs and the inhabited side of the headland.
  for (let i=0;i<39;i++) {
    const x = noise(i+464)*340
    fir(b, x-10, 380 + Math.max(0,x-267)*.71, 23+noise(i+27)*68*(1-x/455), i%4?p.bush:p.grass)
  }
  path('M0 366Q79 355 132 370L206 357L257 372L284 388L318 394L336 412L359 419L373 446L424 474L489 485L391 503L300 498L268 513L197 510L135 529L60 519L0 540Z',p.stone)
  path('M0 369L69 383L141 391L199 379L230 390L297 390L331 421L364 434L392 474L439 478L487 486L380 486L321 470L302 450L240 434L189 413L96 407Z',p.rock)
  path('M0 422L128 406L170 409L159 433L233 411L248 434L301 447L321 466L251 465L211 505L192 479L165 489L145 475L97 514L76 499L22 522L0 514Z',p.crease)
  path('M0 394L89 405L129 395L173 396L156 431L106 436L95 464L0 458ZM239 445L269 451L251 463L189 469ZM336 440L364 439L378 473L327 465Z',p.stone)
  path('M86 419L139 406L102 441L70 447ZM265 402L301 397 327 421 306 417ZM354 448L377 469L363 463ZM124 494L146 475L164 488Z',p.sunlit+'93')
  path('M0 356Q60 340 119 356Q142 349 174 351L239 355Q261 354 280 384L316 403L269 394L236 378L191 381L124 395L68 384L0 393Z',p.grass)
  path('M0 379Q68 354 125 367Q174 364 192 357L238 357L281 384L228 368L183 370L134 379L69 366Z',p.tuft)
  const lit = 1-fade(t,.31,.67)
  const glass = p.cliffs
  // Keeper's cottage.
  path('M71 320H152V362H71Z',p.wall)
  path('M110 317L132 291L158 319V362H110Z',p.dawn)
  path('M75 291H85V322H75Z',p.rock)
  path('M60 324L83 290H136L165 322H153L131 299L113 324Z',p.ruby)
  path('M81 334h12v14H81ZM136 334h12v14h-12Z',glass)
  path('M116 362v-20q6-7 12 0v20Z',p.crease)
  // The cylinder is illuminated from the seaward side.
  const tower = gradient(146,0,248,0,[0,p.hills],[.48,p.wall],[1,p.dawn])
  path('M169 201H221L241 359Q197 370 147 359Z',tower,p.cliffs,2.5)
  const band = gradient(150,0,235,0,[0,p.rock],[.55,p.ruby],[1,p.sunlit])
  path('M162 254Q196 261 228 254L234 301Q198 309 156 301Z',band)
  path('M165 218Q190 226 224 218L224 226Q196 233 164 226Z',p.cliffs+'75')
  path('M173 360V331Q181 317 193 331V363ZM188 281V270Q194 263 200 270V281ZM189 247V237Q195 230 201 237V247Z',p.cliffs)
  path('M189 280v-10q5-5 10 0v10Z',glass)
  path('M150 357Q193 367 239 357L245 365Q194 376 144 365Z',p.stone)
  line(225,223,241,356,p.dawn,3)
  // Rail, glass, roof and weather vane.
  path('M157 210H234L222 222H168Z',p.crease)
  path('M170 166H221V206H170Z',p.dawn,p.crease,3)
  path('M174 171H218V202H174Z',gradient(174,0,218,0,[0,p.sunlit],[.52,p.fur],[1,p.dawn]))
  for (const x of [171,184,207,220]) line(x,167,x,207,p.crease,3.2)
  path('M160 169L195 143L230 169Z',p.ruby,p.crease,2.8)
  line(195,154,195,125,p.crease,3)
  disk(195,142,5,p.crease)
  path('M196 124L221 129L196 135Z',p.scarf)
  for (const x of [151,162,173,184,195,206,217,228,239]) line(x,192,x,208,p.crease,2)
  line(151,192,239,192,p.crease,2)
  line(148,208,242,208,p.crease,7)
  if (lit) {
    c.save()
    c.globalAlpha = lit
    path('M81 334h12v14H81ZM136 334h12v14h-12ZM189 280v-10q5-5 10 0v10Z','#ffdf8e')
    const angle = .12 * Math.sin(t*17-1)
    c.translate(196,182)
    c.rotate(angle)
    path('M0 0L663 -79L666 92Z',gradient(0,0,680,0,[0,'#ffe89f80'],[1,'#ffedb300']))
    halo(0,0,94,'#ffb34361')
    halo(0,0,39,'#ffcb69da')
    disk(0,0,8,'#fffeda')
    c.restore()
    c.save()
    c.globalAlpha = lit
    halo(87,341,22,'#ffd25861')
    halo(142,341,23,'#ffd25855')
    c.restore()
  }
  for (let i=0;i<27;i++) {
    const x = noise(i+286)*318
    if (x>54 && x<255) continue
    fir(b,x,377+Math.max(0,x-264)*.7, 24+noise(i)*58, i%2?p.grass:p.bush)
  }
  path('M271 371Q302 401 311 433M282 389L299 393M364 452L399 475L442 480',null,p.sunlit+'9a',2)
  for(let i=0;i<25;i++) {
    const x = noise(i+81)*523-23, y = 531 - .112*x + noise(i)*14
    line(x,y,x+18*noise(i+44),y,p.foam+'92',2)
  }
}

function travellers(b, t, p) {
  const {c, path, line} = b
  c.save()
  const x = 495 + t * 219, y = 475 + Math.sin(t*12)*1.8
  c.translate(x, y)
  c.rotate(Math.sin(t*15)*.038)
  path('M-42 1L39 0 28 12H-26Z',p.crease)
  line(-3,1,-3,-76,p.crease,2)
  path('M-7-69L-8 -5L-38-7Q-32-48-7-69Z',p.fur)
  path('M0 -65L0 -6L35 -8Z',p.dawn)
  path('M-3-73L-25-70L-3-66Z',p.scarf)
  line(-48,13,42,13,p.foam+'99',1.4)
  for (let i=0; i<10; i++) {
    const w = (48 - i*4) * noise(i+827)
    line(-w * .6,16+i*3,w * .4,16+i*3,p.crease+'60',2)
  }
  c.restore()
  if (t < .25) return
  const birds = [[505,148,1],[561,107,.6],[461,105,.46],[367,171,.52],[410,157,.38]]
  for (const [i,[u,v,s]] of birds.entries()) {
    c.save()
    c.globalAlpha = fade(t,.25,.58)
    c.translate(u + (t-1)*(192-i*10), v+(1-t)*102 + Math.sin(i+18*t)*5)
    c.rotate(-.15)
    c.scale(s,s)
    const lift = 1 + Math.sin(t*38 + i*4.8) * 13
    const wing = new Path2D()
    wing.moveTo(-35,-lift)
    wing.quadraticCurveTo(-19,-12,0,2)
    wing.quadraticCurveTo(15,-12,34,-lift)
    wing.quadraticCurveTo(12,-5,0,8)
    wing.quadraticCurveTo(-15,-5,-35,-lift)
    path(wing,p.cliffs)
    c.restore()
  }
}

function pup(b, t, p) {
  const {c, path, disk, line, gradient} = b
  c.save()
  c.translate(915,520)
  const ink = '#142945'
  const reflected = gradient(1,-52,45,131,[0,p.fur],[.61,p.wall],[1,p.shadow])
  // Hind flippers, belly and the flipper tucked underneath.
  path('M111 66C171 93 197 24 248 27Q276 33 219 82C259 75 289 88 250 110C214 127 160 121 107 123Z',reflected,ink,3)
  path('M187 78Q210 56 228 52M198 100Q218 91 239 98',null,p.shadow,4)
  path('M-66 14C38 -48 112 -4 148 50C163 73 176 80 207 87C169 128 -46 157 -87 109Q-127 78 -66 14Z',reflected,ink,3)
  path('M94 30Q164 102 184 86Q148 117 90 115Z',p.shadow+'3f')
  path('M-65 65C-129 68 -162 99 -149 114C-135 133 -83 121 -54 105',p.wall,ink,3)
  path('M-144 116Q-140 106 -125 102M-128 122Q-119 111 -111 109',null,p.shadow,3)
  for (let i=0;i<16;i++) {
    const x = 77+noise(i+28)*77
    const y = .5*(x-77) + 29 + noise(i+6)*35
    disk(x,y,2+noise(i)*6,p.shadow+'75',2+noise(i)*3)
  }
  // Two scarf ends flutter with the same breeze as the sail.
  c.save()
  c.translate(70,28)
  c.rotate(-.09+Math.sin(t*27)*.055)
  path('M-14 6Q9 -27 56 -36T151 -77L130 -34L145 -28Q106 -4 64 -6Q35 -6 22 20Z',p.ruby,'#572738',3)
  path('M-4 11Q13 -3 55 -4T157 -30L140 -3L155 8Q128 19 74 18T14 31Z', p.scarf,'#67283b',3)
  path('M21 3C52 -4 90 9 143 -19M41 -19Q99 -19 131 -55',null,'#ffb47b70',4)
  c.restore()
  // The head tilts slightly as the last stars disappear.
  c.save()
  c.rotate(mix(-.09,.055,fade(t,.32,.92)))
  const head = gradient(-104,-80,63,96,[0,p.dawn],[.24,p.fur],[.61,p.fur],[1,p.shadow])
  path('M-65 51C-135 20 -125 -68 -70 -95C-6 -131 69 -104 85 -38Q99 -1 82 43C44 92 -23 81 -65 51Z',head,ink,3.5)
  path('M-113 -15C-112 -72 -61 -102 -19 -104M-61 -97Q-54 -112 -37 -117M-42 -104Q-26 -118 -12 -114',null,p.dawn,4)
  path('M-104 -31Q-88 -91 -36 -95M-94 -36Q-92 -53 -74 -71',null,'#fff6c857',3)
  const age = fade(t,.33,.51)
  const blink = t>.72 && t<.755 ? Math.abs(t-.7375)/.0175 : 1
  const open = age * blink
  for (const [i,x] of [-88,-10].entries()) {
    const y = i ? -34 : -29
    if (open < .2) {
      c.save()
      c.translate(x,y+2)
      path('M-10 0Q0 11 12 -1',null,ink,4)
      c.restore()
    } else {
      disk(x,y,i?12:10,ink,15*open)
      disk(x-3,y-5*open,3.3,'#fff',3.3*open)
      disk(x+5,y+6*open,1.8,'#95cbe3',1.8*open)
    }
    disk(x+(i?23:-6),y+31,i?15:10,'#fa877b71',7)
  }
  // Muzzle, nose, smile and whiskers.
  disk(-67,3,27,p.fur,20)
  disk(-38,3,27,p.fur,20)
  path('M-66-13Q-56-20 -39-15Q-34-8 -51-2Q-64-4 -66-13Z',ink)
  path('M-52-4Q-57 11 -69 3M-52-4Q-45 10 -32 1',null,ink,3)
  path('M-80 0L-130-6M-81 7L-142 12M-76 13L-132 30M-21 0L37-10M-23 7L51 8M-24 14L44 30',null,p.cliffs,2.5)
  for(const x of [-72,-31]) {
    disk(x,-4,1.6,p.shadow)
    disk(x+5,-6,1.2,p.shadow)
  }
  c.restore()
  const red = gradient(-81,61,99,36,[0,p.ruby],[.61,p.scarf],[1,p.ruby])
  path('M-92 29Q6 83 88 14Q99 22 99 48Q28 111 -85 62Q-96 45 -92 29Z',red,'#632139',3)
  path('M-82 40Q1 85 81 31',null,'#fff3b657',3)
  path('M66 46Q83 19 102 36Q121 46 104 63Q73 70 66 46Z',p.scarf,'#772638',3)
  const paw = gradient(9,70,29,141,[0,p.fur],[.68,p.wall],[1,p.shadow])
  path('M48 79C24 69 -56 99 -36 127C-24 147 40 139 67 105',paw,ink,3)
  path('M-25 134Q-22 123 -8 118M-8 137Q0 127 8 124',null,p.shadow,3)
  c.restore()
}

function grass(b, t, p) {
  const {c, path, line, disk, gradient} = b
  const bed = gradient(0,571,0,H,[0,p.tuft],[.35,p.grass],[1,p.bush])
  path('M383 740Q506 692 611 693Q708 655 794 629Q887 597 1011 624L1136 589L1200 593V740Z',bed)
  path('M0 667Q151 688 236 682Q348 679 417 740H0Z',p.bush)
  for (let i=0;i<300;i++) {
    const x = noise(i+25)*W
    const edge = x<378 ? 676+(x/378)**3*75 : 720-127*fade(x,453,1100)
    const y = edge + noise(i+779)*(H-edge+40)
    const height = 10+noise(i)*46
    const wind = height * (.29+Math.sin(t*16 + x*.014)*.08)
    line(x,y,x+wind,y-height,i%3?p.grass:p.tuft,4)
    line(x+2,y,x+wind+9,y-height*.51,i%3?p.tuft:p.bush,3)
  }
  disk(972,642,194,p.bush+'a4',32)
  pup(b,t,p)
  for (let i=0; i<96; i++) {
    const x = noise(i+672)*W
    const y = x < 342 ? 696+noise(i)*98 : 782-112*fade(x,384,946)+noise(i)*100
    const size = 4+noise(i+304)*8
    const v = y - size*4
    if (v>H || (x>758 && v<644)) continue
    line(x,y,x+size,v,p.tuft,3)
    if (i%3) {
      disk(x+size,v,size*.44,p.sprig,size*.68)
      continue
    }
    for(let j=0;j<7;j++) {
      const a = tau*j/7
      c.save()
      c.translate(x+size,v)
      c.rotate(a)
      disk(size*.83,0,size*.72,p.fur,size*.38)
      c.restore()
    }
    disk(x+size,v,size*.54,p.sprig)
  }
}

function delivery(b, t, p) {
  if (t <= .08) return
  const {c, path, disk} = b
  // The paper plane from the observatory catches a breeze, dips gently
  // between the lighthouse and the sun, then settles beside the daisies.
  const at = u => ({
    x: -60 + 772*u + 56*Math.sin(tau*u),
    y: 88 + 580*u*u - 42*Math.sin(Math.PI*u) + 34*Math.sin(2*tau*u)
  })
  const u = fade(t,.08,.94)
  const {x,y} = at(u)
  const before = at(u-.002)
  const land = fade(u,.88,1)
  const scale = .34+.77*u
  c.save()
  for (let i=1; i<11; i++) {
    const spot = at(u - i*.009 - .042)
    c.globalAlpha = (1-i*.09)*(1-land)
    disk(spot.x,spot.y,3*scale,'#ffefaa')
  }
  c.globalAlpha = 1
  if (land) disk(x,693,land*45,'#142a3859',7)
  c.translate(x,y)
  c.rotate(mix(Math.atan2(y-before.y,x-before.x)*.59,-.21,land))
  c.scale(scale,scale)
  path('M-35 -22L49 0 -19 20 -13 5Z',p.fur,p.rock,1.5)
  path('M-13 5L49 0 -27 10 -19 20Z',p.wall,p.rock,1.5)
  path('M-8 12L49 0 -19 20Z',p.dawn,p.rock,1.5)
  c.restore()
}

export function drawDawn(canvas, t) {
  const c = canvas.getContext('2d', { alpha: false })
  c.save()
  c.scale(canvas.width/W, canvas.height/H)
  c.lineJoin = c.lineCap = 'round'
  const p = colours(t), b = brush(c)
  const sun = { x: 648 + 113*t, y: 607-387*t }
  heavens(b,t,p,sun)
  distantCoast(b,t,p)
  water(b,t,p,sun)
  cape(b,t,p)
  travellers(b,t,p)
  grass(b,t,p)
  delivery(b,t,p)
  c.restore()
}
