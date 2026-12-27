// Small seasonal scenes. The four older solar terms keep their original
// illustrations in festival-seasons.js, including their postcards and IDs.
import { ink, cream, gold, red, white, sky, sea, glow, repeat, group, at, layer,
  path, line, oval, dot, box, spark, star, heart, bloom, ripple, svg, pup, cloud,
  stars, lighthouse, coast, pine, crescent } from './festival-drawing.js'
import { text, reveal, until, after, changed, picked, windowSnow, gleam,
  stem, bowl, sail, swallow, lotus, maple, yarn } from './festival-props.js'
import { guide, drop, frog, sun, tea, egg, wheat, rice, firefly, ice, pear,
  goose, persimmon, crystal, snow, fire } from './festival-term-art.js'

const join = (items, draw) => items.map(draw).join('')
const desk = () => box(0,256,600,80,'#a35942')+box(0,254,600,12,'#e6a463')+
  line('M0 290H600M0 332H600','#844737',3)
const meadow = () => path('M0 217Q189 167 346 224Q492 167 600 200V336H0Z',sea) +
  repeat(23,i=>stem((i*151)%600,256+i*17%87,.36))
const breeze = (x,y,s=1) => at(x,y,
  line('M0 0H110A12 12 0 1 0 99 -15M25 12H77A9 9 0 1 1 68 22M-23 -10H60',white,3),s)

function yushui() {
  const spots = [[76,142,'青碗上方的雨滴'],[215,103,'白碗上方的雨滴'],[355,149,'花碗上方的雨滴']]
  const awning = box(0,0,600,24,'#2e6976')+repeat(14,i=>box(i*45-6,-23,47,72,'#2e6976',21)+
    box(i*45-3,-16,40,57,'#408895',18)+line(`M${i*45+5} 29l6 4`,'#95d3cd',4))
  const rainbow = repeat(4,i=>line(`M${25+11*i} 189A${181-i*11} ${135-i*11} 0 0 1 ${387-11*i} 189`,
    ['#ff7f7d','#ffcc54','#80da8e','#5baae8'][i],11))
  return {spots,art:coast('yushui')+until(3,repeat(55,i=>line(`M${(i*137)%600} ${i*59%264}l-6 14`,'#efffff9c',2))) +
    reveal(rainbow+cloud(52,194,.58)+cloud(355,185,.6))+awning+guide('yushui',500,203,.89,6)+desk()+
    join(spots,([x,y],i)=>at(x,254,bowl(['#20b0bd','#fff6ea','#ffb466'][i]),1.49)+
      (i===2 ? bloom(x,265,.6,red) : '')+
      changed(i,at(x,y,layer('rain-bead',drop()),.92),
        oval(x,246,49,11,'#63cce9')+ripple(x,245,.78)+
        at(x,219,line('M-6 6L-18 -15M6 6L18 -15',white,5)+star(0,-2,.42)))) }
}

function jingzhe() {
  const strikes = repeat(3,i=>after(i+1,at(157+120*i,96,
    path('M4 -45L-32 6H0L-12 52L39 -12H13L34 -45Z','#ffe14f',cream,4),i===1 ? .87 : .6,8*i-10)))
  const drum = box(85,198,159,79,'#c54640',29) + box(83,228,159,16,gold,2) +
    oval(164,198,79,25,cream,'stroke="#9e4133" stroke-width="7"') +
    repeat(9,i=>dot(99+i*16,249+i*(8-i)*.72,4,cream))
  return {art:coast('jingzhe',true)+meadow()+strikes+cloud(244,45,1.5)+cloud(79,57,1.4)+
    cloud(370,45,1.2)+guide('jingzhe',88,178,.59,-7)+drum+
    layer('drumstick',line('M47 248L159 182','#784235',13)+dot(159,182,17,red))+
    oval(439,260,109,30,'#5b4735')+layer('sleepy-frog',at(439,319,frog(),1.94))+
    path('M287 263Q436 302 600 255V343H287Z','#529760')+
    repeat(6,i=>stem(313+53*i,300+i%2*20,.74))+
    until(1,text(449,189,'Z',28,cream)+text(478,159,'z',21,cream))+
    reveal(at(443,228,bowl('#ffae63'),1.1)+spark(535,175)+text(538,127,'呱',34,white)) }
}

function chunfen() {
  const beam = line('M-197 0H197','#754746',12)+line('M-192 -3H192',gold,4)
  const pan = line('M-52 40L0 -17L52 40',cream,3)+path('M-65 37H65Q53 64 0 64Q-50 64 -65 37',gold,ink,3)
  return {slide:true,stopAt:50,clue:'月亮那头太低了，往左拨一点点。',art:box(0,0,600,336,sky)+
    box(300,0,300,336,'#263465')+stars(37)+cloud(127,73,.84)+cloud(223,168,.58)+
    path('M0 284Q142 205 307 297L327 346H0Z','#60b990')+
    path('M300 291Q475 211 600 270V336H300Z','#3c6491')+
    box(291,151,18,155,'#705454',8)+box(223,298,154,19,'#a76440',8)+
    at(300,143,layer('day-beam',beam+at(-177,0,layer('level-pan',pan+sun()))+
      at(177,0,layer('level-pan',pan+crescent(0,-1,.91)))))+
    dot(300,143,18,cream)+dot(300,143,11,red)+guide('chunfen',300,262,.61)+
    reveal(heart(300,114,.8)+spark(53,123)+spark(546,174)+
      repeat(5,i=>bloom(25+i*39,298-i%2*27,.62,i%2?cream:'#ffb0ab'))+
      repeat(5,i=>star(398+i*45,282+i%2*25,.45)))}
}

function guyu() {
  const spots = [[78,162,'左边的嫩芽'],[213,99,'山顶的嫩芽'],[323,183,'右边的嫩芽']]
  const terraces = repeat(4,i=>path(`M-6 ${90+i*56}Q185 ${52+i*48} 364 ${162+i*35}Q489 ${218+i*21} 614 ${90+36*i}V336H-6Z`,
    ['#8dc676','#60ae65','#419861','#247962'][i]))
  const bush = repeat(47,i=>at((157*i)%387,164+i*53%176,
    oval(0,0,36,17,['#286a57','#428952','#60a54e'][i%3])+line('M-23 0H22','#98c56f',2),1,i%2?25:-25))
  return {spots,art:box(0,0,600,336,sky)+cloud(91,63,.62)+cloud(516,69,.89)+terraces+
    guide('guyu',475,151,.74,5)+desk()+bush+at(477,271,bowl('#bfdb77'),2.38)+
    join(spots,([x,y],i)=>changed(i,at(x,y,dot(0,-6,49,glow)+tea()+spark(30,-36,.53),1.19,i*21-21),
      at(438+i*37,260,stem(0,0,.47),1,22*i)))+
    reveal('<defs><clipPath id="tea-rim"><rect x="400" y="150" width="148" height="102"/></clipPath></defs>'+
      group('clip-path="url(#tea-rim)"',at(475,219,pup('',null,true),.49))+
      oval(477,254,60,9,'#bfdb77')+ripple(477,258,.67)+
      line('M399 212q-25 -26 2 -47M551 215q25 -26 -2 -47','#fffef3cc',6)) }
}

function lixia() {
  const net = line('M229 -5L150 113L159 194Q213 264 285 204L305 137L237 -2','#c74346',8) +
    line('M151 116L265 213M161 175L239 231M193 101L295 179M296 122L179 206M264 97L158 158M289 180L221 231',
      '#ffce5d',5)+dot(226,228,13,red)+repeat(7,i=>line(`M226 231l${8*(i-3)} 62`,i%2?red:'#e59027',6))
  return {choices:['小花','浪花','星星'],art:coast('lixia')+dot(497,91,43,'#ffedaf')+
    repeat(5,i=>at(39+i*76,14,stem(0,0,1.45)+bloom(-20,26,.73,white),1,i*27))+
    net+
    oval(226,135,73,93,cream,'stroke="#fffef9" stroke-width="6"')+
    text(226,153,'?',70,'#c48752')+guide('lixia',462,233,.89,5)+
    repeat(3,i=>picked(i,at(226,138,egg(i),2.65)))+
    line('M146 169Q225 217 303 169M163 201Q219 245 288 201','#de5a45',6)+
    reveal(bloom(121,97,.95,'#ff7f90')+bloom(328,218,1.25,white)+bloom(118,237,1.24,gold)+
      repeat(9,i=>spark(27+i*65,44+i*79%230,.62))) }
}

function xiaoman() {
  const grain = path('M0 109C-121 22 -55 -70 0 -111Q123 0 0 109Z',cream, '#a46a26',5)
  const field = repeat(17,i=>at(12+i*38,272+i*19%56,wheat(i%2?'#f4de69':'#cad461'),1.97,i%3*12-23))
  return {slide:true,stopAt:80,clue:'快漫出来啦，往回拨一点，给明天留点空。',art:coast('xiaoman')+sunAt(396,69)+
    field+guide('xiaoman',470,209,.92,-8)+at(203,169,grain+
      '<defs><clipPath id="wheat-window">'+grain+'</clipPath></defs>'+
      group('clip-path="url(#wheat-window)"',layer('golden-milk',box(-84,109,168,228,'#f8b02a')+
        line('M-75 108q17 -9 36 0t36 0t36 0t36 0','#ffd956',8)))+
      line('M-54 -65H55','#b66e16',6)+line('M-51 -65H51',gold,3)+
      line('M-11 83Q-65 0 -12 -72','#ffffffab',6)+
      repeat(4,i=>line(`M-7 ${64-43*i}h14`,'#8c601e',3))+
      path('M-81 -78L-58 -65L-81 -52ZM81 -78L58 -65L81 -52Z','#cc5a29')+
      reveal(gleam(6,1,1.2)+spark(81,70)+spark(-78,-13)),1.12) }
}

function sunAt(x,y) {
  return dot(x,y,53,'#ffedaa')+dot(x,y,36,'#fff8c4')
}

const duck = () => oval(0,10,35,22,'#ffcf57','stroke="#b36733" stroke-width="2"')+
  dot(24,-11,24,'#ffe67b')+dot(29,-16,4,ink)+oval(48,-6,12,6,'#ff8b44')+
  path('M-21 4Q-17 29 14 13Q4 -1 -21 4','#ffab48')+ripple(4,32,.94)
function mangzhong() {
  const spots=[[96,171,'第一排脚印'],[234,208,'第二排脚印'],[372,249,'第三排脚印']]
  return {spots,art:box(0,0,600,336,sky)+sunAt(330,60)+cloud(92,57,1.1)+
    path('M0 87Q172 8 316 113Q487 26 620 89V173H-9Z','#66a269')+
    box(0,120,600,222,sea)+line('M0 125H600M0 153H600M0 197H600M0 258H600','#559057',10)+
    repeat(6,i=>line(`M${55+i*83} 119L${i*166-235} 348`,'#54895b',6))+
    repeat(17,i=>ripple((37+97*i)%600,138+(77*i)%183,.49))+
    guide('mangzhong',516,188,.79,6)+
    join(spots,([x,y],i)=>changed(i,
      at(x,y,dot(0,0,46,'#fff9d8a8')+oval(-13,9,11,20,'#7b573c')+oval(14,-8,11,20,'#7b573c'),1,-23),
      repeat(4,j=>at(x+(j-1)*18,140+j*53,rice(),.55+j*.18,-4))))+
    reveal(at(460,279,duck(),.75)+at(527,304,duck(),.44)+at(556,262,duck(),.4)) }
}

function xiaoshu() {
  const spots=[[86,136,'左边的萤火虫'],[288,208,'荷花上的萤火虫'],[512,99,'右边的萤火虫']]
  const points=[[164,94],[202,49],[285,36],[358,53],[395,100],[385,128],[431,164],[351,175],[288,163],[182,175],[136,154],[171,123]]
  const fireflies=join(spots,([x,y],i)=>changed(i,at(x,y,layer('hover-bug',firefly()),.92,21*i-20),
    join(points.slice(i*4,i*4+4),([a,b])=>gleam(a,b,.5))))
  const constellation = line('M164 94L202 49L285 36L358 53L395 100L385 128L431 164L351 175L288 163L182 175L136 154L171 123Z','#fff19a',2.8)+
    dot(235,100,6,gold)+dot(335,100,6,gold)+heart(286,112,.46)+
    line('M286 117q-7 14 -18 6M286 117q6 14 18 6M237 116l-38 -7m39 17l-35 8M334 116l38 -7m-39 17l35 8',cream,3)
  return {spots,art:coast('xiaoshu',true)+crescent(102,71,.65)+
    repeat(13,i=>oval(33+i*47,255+i*53%87,43,13,i%2?'#458e75':'#348775'))+
    guide('xiaoshu',459,268,.58,7)+at(110,265,lotus(),1.2)+at(292,284,lotus(),.91)+
    fireflies+reveal(constellation+repeat(12,i=>dot((149*i)%600,208+i*19%119,2.5,gold))) }
}

function dashu() {
  const stripes = box(0,0,600,32,'#f46054')+repeat(12,i=>box(i*50,-30,50,97,i%2?cream:'#ed5954',25))
  const syrup = ['#ff6267','#ffac39','#34b6df']
  return {choices:['西瓜','香橙','海盐'],art:coast('dashu')+stripes+guide('dashu',465,217,.91,-9)+desk()+
    line('M157 230L78 139M260 233L324 137',ink,8)+
    oval(78,139,13,17,white)+oval(325,138,13,17,white)+
    at(203,191,ice('#d2fbff'),3.25)+
    repeat(3,i=>picked(i,at(203,191,ice(syrup[i]),3.25)))+
    reveal(at(203,115,pup('',null,true),.46)+
      path('M149 157Q172 139 207 158Q245 133 258 163L213 180Z',white)+
      spark(87,223)+spark(306,171)+spark(358,252)+dot(254,128,14,red)+stem(258,117,.52)) }
}

function liqiu() {
  const branch = line('M-24 2Q41 82 196 67M82 51L131 7M59 43L66 133M151 66L175 94','#83503b',14)
  const leaves = repeat(19,i=>at(9+i*119%234,13+i*37%89,maple(['#5d9658','#83b249','#ffaf44'][i%3]),.53+i%4*.16,i*53))
  return {slide:true,art:coast('liqiu')+sunAt(486,94)+breeze(265,54,.91)+branch+leaves+
    guide('liqiu',109,236,.81,-8)+
    path('M367 240L449 170L534 240V315H367Z','#f5c486','#9d6445')+
    layer('first-leaf',at(198,115,maple('#e56130')+spark(25,-14,.75),1.04,8))+
    path('M367 229L450 271L534 229V316H367Z','#fff5cd','#93544a')+
    line('M367 316L428 260M534 316L471 260','#cb956b',3)+heart(449,273,1.1)+
    reveal(at(297,161,maple(),.48,23)+at(333,102,maple('#ffbe34'),.43,-22)+
      at(389,133,maple('#ffae39'),.51,79)+gleam(550,223,.78)) }
}

function chushu() {
  const fleet = repeat(3,i=>at(164+i*155,266+(i%2)*24,layer('leaving-boat boat-'+i,
    ripple(0,35,1)+at(0,0,sail([cream,'#f9785a','#ffbd3d'][i]),1.35))))
  const fan = line('M0 15V72','#b07136',8)+path('M0 22Q-64 11 -47 -30Q-31 -62 8 -51Q56 -55 53 -13Q54 15 0 22','#ffe887','#af7135')+
    repeat(6,i=>at(2,18,line('M0 0L-3 -58','#d89435',2),1,21*i-51))
  return {hold:true,art:coast('chushu')+sunAt(407,86)+lighthouse(535,188,.87)+
    path('M0 206Q113 234 157 353H0Z','#408772')+fleet+
    guide('chushu',69,187,.66,-7)+at(174,155,layer('palm-fan',fan),.7,15)+
    after(1,breeze(198,102,.58))+after(2,breeze(294,146,.89))+after(3,breeze(371,68,.74))+
    reveal(at(296,65,swallow(),.55,14)+at(469,109,swallow(),.51,-11)) }
}

const reeds = (x,y,scale) => at(x,y,repeat(6,i=>at(0,0,
  line('M0 0Q21 -101 0 -157','#7e864d',4)+
  at(0,-159,oval(0,0,9,36,'#ffe5a8')+line('M-3 -28L3 30','#d39b5a',2),1,-18),
  .69+i%3*.12,i*12-30)),scale)

function bailu(attempt) {
  const correct = (attempt*2+2)%3
  const spots = [[104,150,'左边的露珠'],[288,111,'中间的露珠'],[471,172,'右边的露珠']]
  const blade = path('M-139 35Q-12 10 111 130Q0 58 -139 35','#7ca349','#4b7351',2)
  return {spots,correct,clue:'再找找，有红条纹、屋顶上亮着黄灯的那一颗。',
    art:coast('bailu')+sunAt(387,63)+reeds(55,328,1.2)+reeds(568,352,1.36)+
      join(spots,([x,y],i)=>at(x,y,blade+at(0,0,drop(),1.57)+
        (correct===i ? lighthouse(1,40,.79) : i===(correct+1)%3 ? at(1,19,sail(),.63) : cloud(0,20,.43)) +
        layer('wrong-'+i,spark(0,75,.92)+text(-43,71,'?',26,white))))+
      guide('bailu',241,276,.56,-6)+
      reveal(path(`M${spots[correct][0]} ${spots[correct][1]-19}L-18 -31H627Z`,'#ffe79c75')+
        gleam(spots[correct][0],spots[correct][1]-20,1.18)+star(342,201,.64))}
}

function qiufen(attempt) {
  const missing = [2,3,1][attempt%3]
  const basket = (x,n) => at(x,250,
    line('M-93 0V-93A93 94 0 0 1 93 -93V0','#975734',11) +
    line('M-92 -63V-93A92 92 0 0 1 50 -170','#ffc779',4) +
    path('M-118 -7L-93 60H93L118 -7Z','#b96d34','#85482d',4) +
    repeat(11,i=>line(`M${-96+19*i} -6l${15-i*3} 60`,'#ffbb56',6)) +
    line('M-103 18H103M-97 41H97','#e89949',7) +
    repeat(4,i=>{
      const fruit=at((i%2?1:-1)*39,-43-67*Math.floor(i/2),pear(),.93)
      return i<n ? fruit : reveal(fruit)
    }) + box(-119,-16,238,19,'#f7ae4d',8))
  return {choices:['1 个','2 个','3 个'],answer:missing+' 个',clue:'左篮里有四个梨。右篮里再放几个，才能凑成四个？',
    question:'左边有四个梨。右边有'+['','一','两','三'][4-missing]+'个，再添几个就一样多？',
    art:box(0,0,600,336,sky)+meadow()+sunAt(290,54)+cloud(185,67,.67)+
      repeat(8,i=>at(i*84,19,maple(i%2?'#d74d38':'#e88528'),.64,i*24))+
    guide('qiufen',301,199,.62)+basket(136,4)+basket(464,4-missing)+
      reveal(heart(297,101,1.09)+text(300,288,'=',42,cream))}
}

function hanlu() {
  const formation=[[72,130],[155,94],[238,58],[321,94],[404,130]]
  return {slide:true,art:coast('hanlu',true)+crescent(510,72,.82)+
    join(formation,([x,y])=>at(x,y,goose(),.64,5))+
    layer('formation-gap',oval(487,167,39,27,'none','stroke="#fff0c9" stroke-width="2" stroke-dasharray="6 7"'))+
    reeds(532,358,1.03)+reeds(7,348,.69)+guide('hanlu',476,262,.64,8)+
    layer('last-goose',at(296,257,goose(),.65,-4))+
    reveal(breeze(196,190,.65)+breeze(338,160,.46)+spark(73,156,.69)) }
}

function shuangjiang() {
  const spots = [[85,163,'左窗上的霜'],[238,148,'中窗上的霜'],[398,168,'右窗上的霜']]
  const window = box(0,0,600,336,sky)+sunAt(480,77)+
    line('M-4 41Q201 102 484 44M84 60V145M238 71V139M398 56V166','#77472e',12)+
    repeat(12,i=>at(34+i*42,52+i%3*13,maple(i%2?'#b53332':'#ec9f39'),.56,87*i))+
    join(spots,([x,y],i)=>at(x,y,persimmon(),1.44,i*7-9))+
    join(spots,([x,y],i)=>layer('first-'+i,
      box(i*157,0,156,280,'#ccedfbdf')+at(x,y,snow(),1.42)+
      repeat(14,j=>at(i*157+9+j*41%148,j*79%248,snow(),.21+j%3*.06))))+
    repeat(4,i=>box(i*157-6,0,13,283,'#8c463b'))+box(0,260,600,76,'#9d503b')+
    box(0,254,530,14,'#dc9061')
  return {spots,wipe:true,art:window+guide('shuangjiang',522,230,.77,5)+
    reveal(breeze(176,225,.64)+spark(325,117)+spark(137,179)+spark(414,223))}
}

function lidong() {
  const wools = ['#dc4051','#2589b1','#57914b']
  const scarf = colour => line('M81 208Q153 255 222 213Q289 173 371 212Q432 248 517 210',ink,39)+
    layer('knitted',line('M81 208Q153 255 222 213Q289 173 371 212Q432 248 517 210',colour,33)+
      repeat(7,i=>at(92+67*i,[213,231,211,194,206,228,215][i],
        line('M-4 -14V14M4 -14V14',cream,3),1,[19,-3,-20,0,21,6,-12][i]))+
      at(361,211,box(-16,0,32,91,colour,7)+line('M-14 68H14M-13 75H14',cream,4),1,-26))
  return {choices:['红枫','海蓝','松绿'],art:coast('lidong')+windowSnow()+pine(305,191,1.05,true)+
    box(0,258,600,78,'#e1f6fb')+guide('lidong',150,172,.81,-5)+at(441,175,pup('',null,true),.79,6)+
    layer('wool',repeat(3,i=>at(219+i*79,279,
      yarn().replaceAll('#ee6891',wools[i]).replaceAll('#ffb2bb','#fff9c2'),.88)))+
    repeat(3,i=>picked(i,scarf(wools[i])))+reveal(heart(289,109,1.36)+spark(343,131))}
}

function xiaoxue() {
  const spots=[[233,80,'上方冰晶'],[320,231,'右下冰晶'],[146,231,'左下冰晶']]
  const pair = crystal()+at(0,0,crystal(),1,180)
  return {spots,art:coast('xiaoxue',true)+crescent(465,75,.84)+windowSnow()+
    guide('xiaoxue',480,235,.82,5)+dot(233,181,143,glow)+
    join(spots,([x,y],i)=>changed(i,
      at(x,y,dot(0,0,30,'#319bd4')+path('M0 -30L26 -8L18 21L-4 31L-27 3L-21 -17Z','#83def8',white)+
        spark(0,0,1.45,white),1,60*i),
      at(233,181,pair,2.93,120*i)))+
    dot(233,181,13,white)+reveal(star(233,181,1.01)+at(480,229,snow('#83d6fa'),.31)+
      repeat(6,i=>at(233,181,gleam(0,-128,.55),1,60*i)))}
}

function daxue() {
  const snowman = at(409,187,pup('',red,true),1.04,8)+
    dot(465,131,8,white)+at(408,184,path('M-7 1L34 -4L-2 11Z','#eb843b','#ad6038',2))+
    dot(423,292,7,ink)
  return {slide:true,art:coast('daxue')+pine(232,191,.89,true)+pine(542,213,1.04,true)+
    path('M0 188Q109 172 256 229T600 204V340H0Z','#deeffa')+windowSnow()+
    guide('daxue',106,183,.79,-5)+oval(409,314,112,15,'#acccdb')+
    layer('snow-track',at(128,272,dot(0,0,50,white)+
      line('M-34 -9Q-14 -43 23 -25','#c6e7f3',7)+at(-11,20,snow('#b3dbe7'),.37)))+
    reveal(snowman+spark(295,145)+spark(527,167)+heart(237,129,1.24))}
}

function xiaohan() {
  const spots=[[165,262,'一号脚印'],[302,207,'二号脚印'],[446,145,'三号脚印']]
  const mark = oval(0,3,13,24,'#4774a1')+repeat(3,i=>dot((i-1)*9,-23+Math.abs(i-1)*4,4,'#4774a1'))
  const branch = line('M602 237Q515 198 515 89L488 4M520 110L415 56L355 65M513 162L579 108','#5d404c',11)
  const plum = [[378,63],[417,58],[461,78],[514,80],[501,30],[566,115],[530,176],[575,212]]
  return {spots,inOrder:true,art:box(0,0,600,336,sky)+sunAt(208,83)+
    path('M0 152Q188 89 338 147L600 80V336H0Z','#afc9e3')+pine(106,150,.58,true)+
    path('M0 171Q228 152 309 124T600 104V350H0Z','#edf8ff')+
    windowSnow()+branch+guide('xiaohan',64,218,.64,6)+line('M103 246L130 288',red,12)+
    join(spots,([x,y],i)=>at(x,y,oval(0,0,48,40,'#d1e7f8')+at(-14,2,mark,.86,38)+
      changed(i,text(16,8,['一','二','三'][i],24,ink),at(17,9,mark,.86,38))))+
    join(plum,([x,y],i)=>after(1+i%3,bloom(x,y,i%2 ? .91 : 1.26,i%2?'#f83f60':'#e71948')))+
    reveal(repeat(11,i=>at(211+31*i,245+i*53%89,oval(0,0,9,4,'#f16c88'),1,i*41))) }
}

function dahan() {
  const window = box(0,0,600,336,sky)+stars(48)+crescent(369,68,.74)+
    pine(66,226,1.05,true)+pine(414,224,.61,true)+windowSnow()+
    line('M143 0V225M318 0V225M483 0V225M0 106H600','#54384c',11)+
    box(0,220,600,111,'#854639')+box(0,218,600,16,'#be6f4a')
  const stove = box(14,135,194,171,'#392f42',18)+box(5,128,216,23,ink,8)+
    box(36,171,150,113,'#ab4735',19)+layer('glowing-fire',dot(113,222,117,glow)+at(112,225,fire(),1.57))+
    repeat(3,i=>box(55+42*i,246,12,34,ink,5))+line('M42 264H174',ink,10)
  const pot = path('M258 236H364L349 302H271Z','#b85434',ink,3) +
    box(249,225,121,26,'#ec7541',8)+oval(309,225,55,11,'#662e37')+heart(307,277,.81)
  return {hold:true,art:window+guide('dahan',490,211,.87,8)+stove+pot+
    after(1,line('M309 227Q302 172 318 153','#72bc59',10))+
    after(2,stem(312,160,1.47))+
    reveal(bloom(272,136,1.12,'#ff8ca8')+spark(358,89,.86)+gleam(256,87,.63)+
      repeat(6,i=>spark(51+i*32,61+i%2*30,.52,gold)))}
}

const scenes = { yushui, jingzhe, chunfen, guyu, lixia, xiaoman, mangzhong, xiaoshu, dashu,
  liqiu, chushu, bailu, qiufen, hanlu, shuangjiang, lidong, xiaoxue, daxue, xiaohan, dahan }

export function story(id, attempt = 0) {
  const scene = scenes[id](attempt)
  return { ...scene, art: svg(id, scene.art) }
}
