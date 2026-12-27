import { ink, cream, gold, white, sky, sea, glow, repeat, group, at, layer,
  path, line, oval, dot, box, spark, star, heart, bloom, ripple, svg, pup,
  lighthouse, coast, pine, crescent } from './festival-drawing.js'
import { text, reveal, until, after, changed, picked, windowSnow, gleam,
  stem, sail, swallow, maple, carnation, plane, fish, soda, book, envelope, mascot } from './festival-props.js'

function valentine() {
  const spots = [[72,175,'左半块巧克力'],[384,175,'右半块巧克力']]
  const sweet = path('M0 -40C-40 -118 -137 -42 -83 24L0 94Z','#713932','#4d2931',5) +
    path('M-5 -39C-48 -101 -113 -38 -75 18L-6 79Z','#a3543e') +
    line('M-78 -13Q-71 -54 -38 -44','#ffbd8a',10) +
    repeat(4,i=>at(-22-i*10,42-i*14,box(-6,-3,12,6,cream,2),1,-32))
  return {spots, art:box(0,0,600,336,sky) +
    repeat(10,i=>heart(i*64,41+i%3*39,.55+i%4*.21)) +
    box(0,263,600,80,'#e6736d') + mascot('valentine',493,191,.9,8)+
    box(46,67,365,239,'#a5354c',26) + box(46,55,365,233,'#f56076',26) +
    box(60,69,337,205,'#fff3cb',19) +
    at(228,160,heart(0,0,5.36)) +
    spots.map(([,y],i)=>layer('sweet-'+i,at(i?337:119,y,group(`transform="scale(${i?-1:1} 1)"`,sweet)))).join('')+
    reveal(gleam(146,100,.77)+gleam(299,209)+heart(228,133,1.58))}
}

function women() {
  const choices=['海风','远山','黎明']
  const telescope = line('M204 202L160 316M204 202L255 317M204 202L197 318','#b98542',10) +
    at(206,179,box(-102,-10,54,21,'#1c2948',5)+box(-68,-22,149,44,'#ffbb5e',8)+
      box(36,-28,61,56,'#da893d',5)+box(79,-34,21,68,ink,4)+box(94,-24,9,48,'#9deaff',4)+
      line('M-54 -22V22M21 -22V22',cream,6),1,-31)+dot(203,210,17,ink)+dot(203,210,8,gold)
  return {choices, art:coast('women',true)+crescent(127,81,.74)+
    path('M0 280Q99 223 261 245T602 217V340H0Z','#302d56')+
    line('M43 126L120 151L163 116L179 54L253 84L340 49','#ffffff70',2) +
    [[43,126],[120,151],[163,116],[179,54],[253,84]].map(([x,y])=>dot(x,y,4,cream)).join('')+
    dot(340,49,52,glow)+star(340,49,.93)+
    mascot('women',448,192,.97,-8)+telescope+
    choices.map((name,i)=>picked(i,gleam(340,49,1.48)+box(371,29,100,39,'#fff2ce',19)+text(421,56,name+'星',21))).join('')+
    reveal(repeat(6,i=>at(340,49,spark(0,42,.5),1,60*i)))}
}

function april(attempt) {
  const correct=(1+attempt*2)%3
  const spots=[[115,215,'左边的雪球'],[300,215,'中间的雪球'],[485,215,'右边的雪球']]
  const snowball=oval(0,8,78,70,'#bbdaed')+oval(-4,-2,74,67,white)+
    line('M-55 -16Q-49 -34 -32 -42','#d8f2ff',8)
  return {spots, correct, clue:'再看看雪团的两边，谁露出了几根小胡须？',
    art:coast('april') + windowSnow() + dot(395,61,39,'#ffef9f') +
      pine(42,198,.67,true) + pine(561,194,.84,true)+
      path('M0 188Q83 139 259 203T609 184V340H0Z','#edfcff')+
      spots.map(([x,y],i)=>at(x,y,oval(0,72,86,12,'#b5dbf4')+
        (i===correct ? changed(i,snowball+line('M-49 3L-84 -3M-52 14L-87 19M49 3L84 -3M52 14L87 19',ink,3),
          mascot('april',0,-20,.81,-8)+star(-71,-71,.74)) :
          snowball+layer('wrong-'+i,at(0,-104,fish('#f49154'),.69,-15)+line('M-10 -7L-31 1M-10 1L-30 -8M30 1L10 -8M31 -7L10 2','#8bb4d3',4))))).join('')+
      repeat(5,i=>dot(14+i*131,310-i%2*14,13+i%3*3,'#cee8f8'))}
}

function labor() {
  const spots=[[100,234,'左边空位'],[245,234,'中间空位'],[390,234,'右边空位']]
  const plank=box(-63,-42,126,84,'#a76438',6)+box(-63,-49,126,83,'#f0b76f',6)+
    line('M-37 -26H18M23 12H47M-38 3H5','#d89455',4)+dot(-46,-32,5,ink)+dot(47,20,5,ink)
  return {spots,art:coast('labor')+dot(203,69,46,'#ffeaba')+
    path('M0 148Q110 122 250 149T600 124V340H0Z',sea)+
    layer('mail-boat',at(277,119,sail('#ff635c')+ripple(0,37,.68),1.29))+
    repeat(4,i=>box(14+i*145,174,25,146,'#734d3e',8)+oval(26+i*145,174,15,8,'#d3945c'))+
    box(0,193,600,12,'#583f39')+box(0,254,600,13,'#583f39')+
    spots.map(([x,y],i)=>at(x,y,changed(i,box(-63,-49,126,87,'#043e5975',5)+
      line('M-17 -6H17M0 -23V11',cream,8),plank))).join('')+
    at(530,234,plank)+mascot('labor',522,150,.72,8)+reveal(gleam(130,68,.76)+at(123,131,envelope(),.56,9))}
}

function youth() {
  const folded = path('M-98 46L79 -74L54 76Z','#ffe4a1',ink) +
    path('M-100 46L79 -74L-15 66Z',white,ink)+line('M-14 58L80 -74','#ff9063',4)
  return {art:coast('youth')+dot(310,54,34,'#ffe599')+lighthouse(37,208,.7)+
    mascot('youth',464,213,.93,6)+
    until(1,at(191,162,box(-104,-85,208,170,white,5)+line('M-90 0H90','#8fd1e8',3)+
      heart(63,55,.92)+line('M-69 -53H30M-69 -30H64','#9eb5d8',5),1,-7))+
    after(1,until(2,at(192,158,folded)))+
    after(2,layer('paper-flight',at(217,190,plane(),2.35,-15)))+
    reveal(group('stroke-dasharray="10 10"',line('M349 293C17 249 71 113 112 147Q129 178 78 197C6 223 97 55 240 120','#fffdc7',4))+
      at(408,41,swallow(),.57)+at(481,69,swallow(),.41))}
}

function mother() {
  const spots=[[96,142,'珊瑚红的康乃馨'],[212,83,'粉色的康乃馨'],[320,159,'深红的康乃馨']]
  return {spots,art:coast('mother')+
    path('M0 274Q88 187 302 256T610 204V337H0Z','#77a861')+
    repeat(17,i=>bloom(11+i*36,303+i%3*11,.52,i%2?white:gold))+
    mascot('mother',474,190,.94,6)+
    spots.map(([x,y],i)=>at(x,y,changed(i,line(`M0 0L${12-i*9} ${279-y}`,'#277053',8)+
      stem(0,79,1.15)+carnation(['#f4534e','#ff9eb5','#b72954'][i]),''))).join('')+
    spots.map((_,i)=>picked(i,at(202,238,line('M0 50V-90','#28674c',6)+
      at(0,-105,carnation(['#f4534e','#ff9eb5','#b72954'][i]),1.3),1,(i-1)*34))).join('') +
    reveal(at(202,241,path('M-113 -68L7 72L115 -66Q25 -8 -113 -68',cream)+
      path('M-97 -59L6 72L45 -35Z','#ffcfaa')+
      path('M0 0Q-61 -46 -54 2Q-48 43 0 0Q56 47 55 1Q51 -44 0 0','#ed5377')+heart(0,0,.88))) }
}

function father() {
  const boot=path('M-16 -38H28L30 21Q30 39 8 39H-49Q-67 35 -53 12L-16 2Z','#fca633',ink) +
    line('M-55 31H27M-19 -34H31','#964732',7)+star(7,-7,.65)
  return {slide:true,art:coast('father')+dot(148,88,56,'#ffe393')+
    path('M-8 189Q169 172 303 192Q455 214 609 186V341H0Z',sea)+
    repeat(8,i=>box(85+9*(i%5),193+i*12,99-11*(i%4),4,'#ffde92',3))+
    mascot('father',450,155,.81,8)+path('M318 199Q431 241 595 182Q556 292 403 275Q350 276 318 199','#96553e',ink)+
    line('M322 197Q469 228 594 182','#ffb461',12)+line('M403 199Q318 19 153 81',ink,7) +
    layer('rod-string',line('M153 80V267',cream,3))+
    '<defs><clipPath id="fest-waterline"><rect width="600" height="256"/></clipPath></defs>' +
    group('clip-path="url(#fest-waterline)"',layer('catch-boot',at(153,315,boot,1.22,18)))+
    ripple(151,258,1.33)+
    reveal(at(226,164,fish(),.93,-29)+spark(79,123,.94)+spark(264,129,.64))}
}

function friendship() {
  const spots=[[158,211,'左杯橙子汽水'],[442,211,'右杯莓果汽水']]
  const friends = at(85,158,pup('tree','#458fc3'),.64,8)+at(512,158,pup('qixi','#e87578'),.64,-9)
  return {spots,art:coast('friendship')+friends+
    box(0,237,600,103,'#db975e')+repeat(6,i=>line(`M${22+i*108} 246l-28 95`,'#bb784f',4))+
    spots.map(([x,y],i)=>layer('cheers-'+i,at(x,y,soda(i?'#fc7799':'#ffae44')+
      picked(i,at(4,-7,box(-7,-7,14,14,'#d6faffbf',3),1,26)+at(-7,6,box(-6,-6,12,12,'#cdffffcc',2),1,-9)),1.92))).join('')+
    reveal(heart(301,71,1.94)+spark(239,91,1.12)+spark(353,65,1.21)+
      repeat(13,i=>dot(211+i*15,288+i%4*7,3,i%2?cream:gold)))}
}

function teacher() {
  return {choices:['木','氵','口'], answer:'氵',clue:'想想江、河、湖，左边都有谁？',
    art:box(0,0,600,336,sky)+box(24,23,551,253,'#bd7949',15)+box(35,35,529,225,'#215757',4)+
      line('M63 207Q96 183 129 207T197 207T265 207T332 207','#89c7b8',5)+
      layer('empty-radical',text(230,174,'每',112,cream,'serif')+box(87,82,84,101,'#e9ffeb24',11)+text(130,152,'?',52,white))+
      reveal(text(187,179,'海',130,'#8ee6ff','serif')+star(305,80,.8)+spark(293,139,.86))+
      box(0,278,600,67,'#b17a4d') + box(122,248,71,12,'#feeff7',4)+box(70,239,41,21,'#faad52',5)+
      mascot('teacher',452,192,.89,6)+at(452,275,book(),1.27)}
}

function thanks() {
  const spots=[[98,105,'金色枫叶'],[254,72,'橘色枫叶'],[428,94,'红色枫叶']]
  return {spots, art:box(0,0,600,336,sky)+line('M-8 32Q226 -37 418 16T634 11','#7c4651',14) +
    repeat(19,i=>at(9+i*36,17+13*Math.sin(i),maple(i%2?'#f9c557':'#b83335'),.47,41*i))+
    box(0,234,600,108,'#7e4c43')+mascot('thanks',479,223,.79,8) +
    at(206,225,book(),2.94) +
    spots.map(([x,y],i)=>changed(i,at(x,y,maple(['#ffe16a','#ff7c29','#bc3335'][i]),1.15,70*i),
      at(138+i*57,208-i%2*33,maple(['#ffcf42','#ff7c29','#bc3335'][i]),.82,40*i))).join('')+
    reveal(box(139,233,138,43,'#fff3cf',5)+text(206,264,'谢谢你',28,'#b44843','serif'))}
}

const scenes = { valentine, women, april, labor, youth, mother, father, friendship, teacher, thanks }
export function story(id, attempt) {
  const scene = scenes[id](attempt)
  return { ...scene, art: svg(id, scene.art) }
}
