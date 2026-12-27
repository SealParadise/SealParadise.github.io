import { ink, cream, gold, red, white, sky, glow, sea, repeat, at, layer,
  path, line, oval, dot, box, spark, star, bloom, ripple, svg, lantern, pup,
  cloud, coast, pine, crescent } from './festival-drawing.js'
import { text, reveal, until, after, changed, windowSnow, gleam, stem, bowl,
  dumpling, sail, swanKite, swallow, lotus, maple, mascot } from './festival-props.js'

function laba() {
  const foods = [
    [110,105,'红豆', '#ad3947'], [241,79,'莲子', '#ffedbd'], [365,140,'红枣', '#ea534a']
  ]
  const kitchen = box(0,0,600,336,sky) + windowSnow() +
    repeat(3,i=>box(10+204*i,0,9,226,'#79434c')) + box(0,171,600,10,'#82424b') +
    lantern(551,75,.7) + box(0,227,600,109,'#b16a50') + line('M0 238H600M0 314H600','#e89764',4)
  const pot = at(224,238,bowl('#aa4a45'),2.52) + oval(221,221,83,15,'#d28051')
  const scoops = foods.map(([x,y,,color],i) => {
    const beans = repeat(3,j=>at((j-1)*24,j%2?-17:9,
      oval(0,0,12,15,color)+line('M-6 -4L-2 -8',cream,3),1,j*41))
    return changed(i,at(x,y, dot(0,0,48,'#ffeaae')+dot(0,0,42,'#804455')+beans),
      at(178+i*45,221,beans,.55))
  }).join('')
  const steam = repeat(3,i=>line(`M${140+i*81} 171q-15 -13 3 -31t0 -32`,'#fffddd90',6))
  return { spots: foods, art: kitchen + mascot('laba',480,197,.87,8) + pot + scoops +
    reveal(steam + at(224,142,pup('',null,true),.49) + oval(224,195,49,7,'#ffe4b8') +
      spark(146,126) + spark(292,81,1.1)) }
}

function xiaonian() {
  const panes = [[118,118,'左上方的雾'],[291,126,'右上方的雾'],[208,246,'下面的雾']]
  const window = box(0,0,600,336,sky) + box(28,14,356,310,'#9e3635',14) +
    box(41,26,330,285,'#a9d6e3',7) + repeat(3,i=>pine(85+i*118,286,.62,true)) +
    box(41,257,330,54,'#ecfafe')+windowSnow()
  const paper = dot(205,171,118,'#fff3cd')+dot(205,171,109,'#e2513f')+
    repeat(20,i=>at(205,171,path('M0 -85L-7 -96L0 -104L7 -96Z','#fff5d5'),1,18*i)) +
    at(205,165,pup('spring',red,true),.65,-9)
  const fog = panes.map(([x,y],i)=>changed(i,at(x,y,
    repeat(9,j=>at(0,0,dot(0,37,46,'#e3f6fded'),1,40*j))+dot(0,0,57,'#e3f6fd')+
    line('M-33 -8L12 -30M-14 8L28 -11',white,6)),gleam(x,y,.45))).join('')
  return {spots:panes, art: window + reveal(paper) + fog + lantern(534,60,.81) +
    mascot('xiaonian',481,223,.87,-7) + at(403,256,box(-28,-28,56,56,gold,9)+
      line('M-19 -12H19M-19 12H19',cream,4),1,-22)}
}

function lichun() {
  const branch = line('M67 336Q156 281 192 162T301 27M167 221Q149 154 78 105M211 109L199 62M182 190L289 147','#82543b',12)
  const flowers = [[126,157],[84,103],[190,193],[209,111],[199,63],[285,147],[295,33],[249,66],[152,233]]
    .map(([x,y],i)=>after(1+i%3,at(x,y,stem(0,5,.76)+bloom(0,0,1.34,i%2?'#ff7a95':'#ffb0c1'),1,i*48))).join('')
  return {hold:true, art: coast('lichun')+dot(415,74,44,'#fff1b3') +
    path('M0 236Q182 206 302 245T610 218V346H0Z','#8cc969') +
    branch + until(1,line('M78 102Q116 130 131 149M214 104Q245 45 299 26','#fffef6',11)) +
    flowers + layer('melting',path('M-3 233Q187 181 359 247Q463 260 606 198V344H-3Z','#ebfaff')) +
    mascot('lichun',455,216,.88,9) + reveal(at(380,75,swallow(),.64,-13)+at(513,69,swallow(),.42,12) +
      repeat(11,i=>bloom(16+54*i,285+i%3*18,.51,i%2?gold:white))) }
}

function longtaitou() {
  const spots = [[172,140,'左眼'],[314,140,'右眼']]
  const antler = line('M0 0L-26 -42L-20 -79M-26 -42L-51 -56',gold,13)
  const head = at(167,103,antler)+at(316,102,antler,1,67)+
    path('M108 86L60 62Q54 128 122 142M369 89L419 53Q424 126 364 142','#49ca93',ink) +
    path('M86 197Q56 58 235 65Q413 46 392 205Q373 264 244 263Q104 285 86 197Z','#39aa8f',ink,5) +
    path('M187 65L228 27L269 66L230 92Z',gold,ink) + dot(229,62,13,red) +
    oval(242,217,97,38,'#ffe499',`stroke="${ink}" stroke-width="4"`) + dot(196,204,7,ink)+dot(289,204,7,ink)+
    line('M209 228Q242 253 272 228M179 223Q139 178 76 211T22 173M304 218Q378 170 425 209T487 158',ink,5) +
    spots.map(([x,y],i)=>at(x,y,dot(0,0,41,ink)+dot(0,0,36,white) +
      changed(i,oval(0,0,23,23,'none','stroke="#e69b43" stroke-width="4" stroke-dasharray="6 7"'),
        dot(0,0,27,ink)+dot(-10,-9,9,white)+dot(12,9,4,cream)))).join('')
  return {spots, art: coast('longtaitou') + reveal(repeat(16,i=>line(`M${10+i*41} ${8+i%3*39}l-16 29`,'#b8ffff',4))) +
    layer('dragon-rise',head)+cloud(88,287,1.58)+cloud(322,313,1.86)+
    mascot('longtaitou',503,241,.73,8)+reveal(star(431,72,.75)+spark(47,124)) }
}

function shangsi() {
  const petals=repeat(15,i=>at((13+i*91)%600,66+(i*107)%245,oval(0,0,7,3,'#ffe1df'),1,39*i))
  return {slide:true,art:coast('shangsi')+
    path('M0 141Q231 109 307 174Q442 247 606 158V311Q407 372 243 257Q164 211 -9 255Z',sea)+
    path('M-10 357V246Q159 179 270 272Q408 349 612 309V352Z','#a7d684')+
    path('M366 336Q506 247 510 171L619 96V340','#7fb271')+
    line('M-12 116Q111 28 284 51M133 53L169 4','#684556',10)+
    repeat(10,i=>bloom(22+i*30,47+Math.sin(i)*25,1+i%3*.24,i%2?'#ff8d9f':'#ffc2ce'))+
    petals + mascot('shangsi',499,191,.88,8)+
    layer('peach-boat',at(73,175,sail('#fe7b9c')+bloom(0,-21,1.33,'#ffe6ec')+ripple(0,41,.74),1.14))+
    reveal(gleam(417,192,.66)+bloom(550,150,.85,'#ffacbf')+bloom(434,280,.72,cream))}
}

function qingming() {
  return {slide:true,art:coast('qingming')+
    path('M0 238Q166 182 269 241T610 190V338H0Z','#7cb599') +
    path('M0 297Q140 235 317 280T610 250V340H0Z','#b4d77b') +
    repeat(7,i=>line(`M${387+i*32} -12q-23 61 -55 ${81+i%3*35}`,'#599e6e',5)+
      repeat(4,j=>at(386+i*32-j*11,j*21,oval(-7,0,5,17,'#8dc967'),1,42))) +
    mascot('qingming',446,215,.85,-8) + at(356,244,box(-14,-19,28,38,'#ab723b',5)+
      line('M-12 -8H12M-12 0H12M-12 8H12',cream),1,25) +
    // The reel remains fixed as the other end of the string rises.
    layer('kite-string',line('M355 236Q234 249 131 93','#fff9db',3)) +
    layer('kite-flight',at(131,94,swanKite(),1.55,-14)) +
    reveal(at(226,60,swallow(),.6,-19)+at(280,94,swallow(),.45,8)+cloud(44,191,.6))}
}

function summer() {
  const umbrella = path('M-190 0Q-173 -90 0 -95Q170 -91 190 0Q139 38 96 0Q48 32 0 0Q-55 32 -96 0Q-141 38 -190 0','#ed6456',ink) +
    path('M-96 0Q-82 -72 0 -95Q-51 -82 0 0Q-54 33 -96 0M96 0Q76 -70 0 -95Q136 -74 190 0Q136 37 96 0',cream)+
    dot(0,-96,8,'#da4336')
  return {hold:true,art:coast('summer')+dot(497,79,50,'#ffe16d')+
    path('M0 263Q144 223 354 266T609 231V340H0Z','#ffe5a9')+
    at(254,289,layer('parasol',oval(0,0,207,21,'#ad733850')))+
    line('M255 55V286','#996443',12) + mascot('summer',341,228,.77,11)+
    at(140,240,pup('', '#f66865',true),.62,-17)+
    at(255,132,layer('parasol',umbrella))+
    reveal(text(433,201,'Z z z',22,white)+
      at(491,280,path('M-56 -17H56A56 56 0 0 1 -56 -17','#5c9b52')+
        path('M-48 -17H48A48 48 0 0 1 -48 -17','#f8655b')+
        dot(-24,-2,3,ink)+dot(21,1,3,ink)+dot(2,12,3,ink),.93,14))}
}
function zhongyuan() {
  const spots=[[102,241,'第一盏莲花灯'],[274,266,'第二盏莲花灯'],[487,253,'第三盏莲花灯']]
  const lamps=spots.map(([x,y],i)=>at(x,y,ripple(0,38,1.07)+
    changed(i,dot(0,-18,9,'#e5d6c2'),dot(0,-22,68,glow)+
      path('M0 -6Q-21 -11 1 -44Q23 -10 0 -6',gold)+dot(0,-16,6,white))+
    lotus(),1.28)).join('')
  return {spots,art:coast('zhongyuan',true) + crescent(205,77,1.03)+
    box(0,166,600,172,sea) + at(400,127,pup('moon','#9e7cc6'),.68,7)+
    path('M293 171Q409 196 492 171Q468 229 377 214Q329 217 293 171','#713c46')+
    line('M304 173Q392 193 488 172','#efa861',6)+
    reveal(repeat(10,i=>at(31+i*62,184+12*Math.sin(i),dot(0,-12,58,glow)+lotus(),.31+i%3*.06)))+
    layer('floating-lamps',lamps)}
}

function chongyang() {
  const hikers = at(480,99,pup('', '#9d5f46',true),.52,-5) +
    at(480,90,[-1,1].map(d=>oval(21*d,0,15,13,'#c1ebff66',`stroke="${ink}" stroke-width="2.5"`)).join('')+
      line('M-6 -1H6',ink,2))
  return {art:coast('chongyang')+dot(211,79,45,'#ffe688')+
    path('M0 300Q168 302 299 198Q411 124 600 94V336H0Z','#9c483c') +
    path('M0 315H158V262H259V209H360V156H600V336H0Z','#d79d65') +
    repeat(4,i=>box(0+i*101,309-i*53,i===3?320:178,11,'#ffe2a8',5)) +
    repeat(10,i=>at(521+i%3*36,153+Math.floor(i/3)*48,maple(i%2?red:gold),.8,-14+i*24))+
    hikers + layer('hiker',mascot('chongyang',90,249,.57,-7)) +
    reveal(gleam(418,39,.55)+repeat(5,i=>bloom(279+i*43,155,1.01,i%2?gold:cream))) }
}

function winter() {
  const folds = repeat(3,i=>after(i+1,line(`M${115+i*68} ${192-i%2*18}q14 9 21 25`,'#d28940',10)))
  return {art:coast('winter') + windowSnow()+pine(45,198,.7,true)+pine(328,230,.54,true) +
    mascot('winter',462,167,.89,6) + box(0,241,600,95,'#a35a3c')+
    oval(192,273,160,38,'#6289a5')+oval(192,266,155,36,white)+
    until(3,path('M65 240Q106 162 186 176Q266 163 323 239Q253 298 68 251','#ffe5a0','#b3784e',4)+folds)+
    reveal(at(193,211,dumpling(),3.43)+dot(151,217,8,ink)+dot(236,217,8,ink)+
      line('M177 223L193 231L209 223ZM193 231Q182 247 169 239M193 231Q206 247 218 239M96 223L135 231M100 242L135 239M255 232L288 224M257 242L287 245',ink,4)+
      repeat(3,i=>line(`M${137+55*i} 117q-15 -16 0 -35t0 -28`,'#fff8dc',6))) +
    at(445,267,dumpling(),1.24,9)+at(534,282,dumpling(),1.15,-6)}
}

const scenes = { laba, xiaonian, lichun, longtaitou, shangsi, qingming, summer, zhongyuan, chongyang, winter }
export function story(id) {
  const scene = scenes[id]()
  return { ...scene, art: svg(id, scene.art) }
}
