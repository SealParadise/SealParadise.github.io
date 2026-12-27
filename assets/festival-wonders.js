import { ink, cream, gold, red, white, sky, sea, glow, repeat, group, at, layer,
  path, line, oval, dot, box, spark, star, heart, bloom, ripple, svg, pup, cloud,
  stars, lighthouse, coast, pine, crescent } from './festival-drawing.js'
import { text, reveal, until, after, changed, picked, windowSnow, gleam, fish,
  globe, shell, book, envelope, pumpkin, bell, yarn, plane, mascot } from './festival-props.js'

function seal() {
  const spots = [[104,194,'左边的小鼻尖'], [300,152,'中间的小鼻尖'], [496,210,'右边的小鼻尖']]
  return {spots,art:box(0,0,600,336,sky)+
    path('M0 157L102 74L165 143L275 85L367 161L512 84L600 142V228H0Z','#83b5d8')+
    path('M58 113L102 74L137 113L112 109L94 120L90 106ZM220 115L275 85L320 122L268 107ZM443 119L512 84L558 111L497 103Z',white)+
    box(0,157,600,180,sea)+windowSnow()+
    spots.map(([x,y],i)=>at(x,y,
      path('M-95 45L-50 2L52 10L92 38L82 73L26 85L-69 75Z','#95d8f4')+
      path('M-95 45L-50 2L52 10L92 38L59 52L-42 58Z','#f5fcff')+
      changed(i,oval(0,22,54,27,'#bfebff')+oval(0,17,49,27,'#e8f8fe')+
        path('M-13 0Q0 -9 13 0Q11 10 0 11Q-12 9 -13 0',ink)+dot(-4,-1,3.5,white)+
        line('M-17 11L-47 5M-17 18L-43 22M17 11L47 5M17 18L43 22',ink,2),
        at(0,-32,pup('', ['#ef6258','#3988c8','#e4973c'][i],i!==1)+
          repeat(6,k=>dot(k*20-50,-45-k%2*15,4+k%3,'#89a1b1')) +
          at(i===2?-91:91,15,oval(0,0,20,46,'#eefcff',`stroke="${ink}" stroke-width="4"`),1,i===2?-20:20),.66,10*(i-1))) +
      ripple(0,91,.8))).join('') +
    reveal(heart(196,99,1.03)+heart(413,102,1.2)+spark(361,49,.85))}
}

function earth() {
  const spots = [[94,237,'左边的灯'],[247,237,'中间的灯'],[400,237,'右边的灯']]
  const galaxy = at(253,73,oval(0,0,370,59,'url(#fest-stardust)'),1,-13)+
    '<defs><radialGradient id="fest-stardust"><stop stop-color="#f8b4ff" stop-opacity=".63"/><stop offset="1" stop-color="#a299ef" stop-opacity="0"/></radialGradient></defs>'+
    repeat(188,i=>dot((i*43)%600,132-i%45+(i*43%600)*-.16+20*Math.sin(i),.7+i%3*.6,i%2?cream:'#fff'))+
    line('M70 111L163 76L212 104L286 61L343 89L423 45','#b8e7ff',1.5)+
    [[70,111],[163,76],[212,104],[286,61],[343,89],[423,45]].map(([x,y])=>spark(x,y,.7)).join('')
  return {spots,art:coast('earth',true)+reveal(galaxy)+
    path('M0 263Q265 200 612 255V344H0Z','#192542')+
    spots.map(([x,y],i)=>at(x,y,
      box(-61,-45,122,117,['#823f51','#385774','#5f4768'][i]) +
      path('M-74 -43L1 -101L74 -43Z','#16233a') + box(-40,-33,80,68,'#102949',5)+
      changed(i,dot(0,0,97,glow)+box(-37,-30,74,62,'#ffdc7e',4),dot(-15,-10,2,'#c2eaff'))+
      line('M-39 1H40M0 -33V34',ink,6))).join('')+
    mascot('earth',531,244,.63,8)+reveal(at(520,88,globe(),1.17,15)) }
}

function books() {
  return {art:box(0,0,600,336,sky)+stars(44)+
    box(0,231,600,107,'#986453') + mascot('books',490,191,.94,8)+
    at(220,240,group('transform="scale(1 .58)"',book()),4.35) +
    after(1,path('M83 236Q126 165 196 208Q287 161 363 222L213 256Z','#39a6bb')+
      ripple(164,216,.7)+ripple(258,224,.52))+
    after(2,path('M140 206L103 88L199 170L241 68L315 187Z','#378276')+
      path('M103 88L137 116L119 124ZM204 160L241 68L264 145L237 125Z','#97d592')+
      path('M85 213Q142 152 264 203Q327 177 368 209L218 240Z','#79af65'))+
    reveal(lighthouse(225,185,1.46)+path('M232 68L435 33V85Z','#ffeba46b')+
      cloud(116,144,.62)+cloud(329,106,.52)+
      repeat(5,i=>bloom(134+i*42,196+i%3*8,.5,i%2?cream:gold))+
      at(309,188,pup('',red,true),.32,-11)+spark(165,68,1.25))}
}

function museum() {
  const spots=[[91,184,'鱼尾上的沙子'],[210,136,'石头上方的沙子'],[300,212,'右下角的沙子']]
  const fossil = path('M109 177L56 121L58 229Z',cream,'#a97448',4)+
    line('M99 177Q194 156 291 177',cream,11)+
    repeat(6,i=>line(`M${117+i*23} 169q14 -26 -7 -47M${117+i*23} 170q14 30 -8 50`,cream,7))+
    path('M253 128Q313 122 348 177Q306 230 257 218Q276 175 253 128',cream)+
    dot(300,160,10,'#75513b')+line('M308 184L345 178','#79583d',5)
  const sand = (x,y)=>at(x,y,repeat(13,j=>at(0,0,dot(0,35,31,'#e1a966'),1,28*j))+
    dot(0,0,39,'#e1a966') + repeat(15,j=>dot(43*Math.cos(j*7),39*Math.sin(j*3),1.7+j%4,'#ffd190'))+
    line('M-20 4L10 -11M0 13L19 3',cream,3))
  return {spots,art:box(0,0,600,336,sky)+box(0,270,600,66,'#8a5042')+
    path('M18 93L117 52L328 56L387 119L373 259L297 291L47 278L11 206Z','#926449',ink)+
    path('M18 93L117 52L323 56L371 125L355 251L287 273L51 267L12 199Z','#b98457')+
    fossil+spots.map(([x,y],i)=>changed(i,sand(x,y),spark(x,y,.72))).join('')+
    mascot('museum',493,201,.88,6)+at(408,212,box(-11,-62,22,83,'#88422e',8)+box(-25,-7,50,29,gold,4)+
      repeat(7,i=>box(-26+i*7,20,8,33+i%3*4,'#ffdca9',3)),.92,44)+
    reveal(box(107,264,184,43,cream,7)+text(198,293,'远古的鱼',21)+at(473,65,fish(),.89,-12))}
}

function ocean() {
  const spots=[[99,219,'塑料瓶'],[248,190,'吸管'],[396,224,'塑料袋']]
  const rubbish=[
    box(-20,-43,40,86,'#d6f2fd',13)+box(-11,-53,22,16,'#f6725b',4)+box(-21,-17,42,29,'#319cb6',2),
    line('M-29 -45L-7 -31L3 44',white,17)+repeat(5,i=>line(`M${-10+i*2} ${-22+i*14}l10 -6`,red,6)),
    path('M-32 -46H-14V-26Q-1 -13 14 -26V-46H31L40 31Q9 50 -42 33Z','#fffefaad','#4483a5')]
  const turtle = oval(0,0,40,36,'#94d46b')+
    repeat(4,i=>at(i%2?33:-33,i<2?-21:23,oval(0,0,22,10,'#7fc15e'),1,i%3?-38:38))+
    dot(0,-42,22,'#94d46b')+dot(-11,-47,4,ink)+dot(11,-47,4,ink)+
    path('M0 -28L28 -14L25 13L0 27L-24 11L-27 -15Z','#2c8d70')+
    line('M-10 -7L9 -7L14 9L-3 15L-14 3Z','#bee790',4)
  return {spots,art:coast('ocean')+dot(382,66,41,'#ffec98')+
    path('M0 143Q211 102 342 150Q440 176 617 144V336H0Z',sea)+
    path('M0 255Q176 191 328 228T610 195V341H0Z','#ffdb97',white,9)+
    mascot('ocean',513,166,.8,12)+
    spots.map(([x,y],i)=>changed(i,at(x,y,rubbish[i],.91,i===0?-28:26),spark(x,y,.65))).join('')+
    reveal(repeat(5,i=>dot(251+19*(i%2),301-i*21,5,'#c9945e'))+ripple(269,166,1.48))+
    layer('swimmer',at(266,287,turtle,.75,-7))}
}

function cat() {
  const kitten = path('M-66 -31L-71 -96L-22 -72Q9 -82 30 -68L69 -98L64 -23Q85 45 0 46Q-80 41 -66 -31','#ffbe71',ink,4) +
    path('M-61 -50L-59 -79L-37 -64M37 -62L60 -80L54 -49','#fc8379')+
    line('M-21 -65L-16 -47M0 -67V-45M22 -63L16 -46','#df833c',8)+
    oval(0,10,49,28,'#fff3d9')+line('M-44 -9Q-32 2 -21 -9M21 -9Q35 2 44 -9',ink,5)+
    heart(0,3,.49)+line('M0 9Q-4 21 -17 14M0 9Q5 21 17 14M38 8L88 0M37 18L87 24M-38 8L-88 0M-37 18L-87 24',ink,3)+
    oval(-45,42,21,16,'#fff2dd')+oval(43,42,21,16,'#fff2dd')
  return {slide:true,art:box(0,0,600,336,sky)+
    repeat(10,i=>line(`M${i*69} 0V226`,'#dd7d5763',6))+
    box(0,225,600,112,'#b56944')+box(0,209,600,20,'#fff3bd')+
    oval(457,253,125,43,'#a52f56')+oval(457,240,125,42,'#ea6378')+
    until(3,layer('cat-watches',at(145,193,kitten,.92)))+
    layer('roommate',mascot('cat',456,158,.87,7))+
    box(53,138,190,136,'#a05a39',6) + box(53,153,190,121,'#d39958',7)+
    path('M53 143L22 116L93 130L237 128L270 116L244 153L53 154Z','#ffc370')+
    box(136,154,31,120,'#ffd595')+at(97,201,heart(0,0,1.13))+
    layer('rolling-yarn',at(242,272,yarn(),1.12))+
    reveal(at(457,183,kitten,1.1,-5)+text(521,99,'z Z',25,white)+heart(282,60,1.06))}
}

function post(attempt) {
  const signs = [star(0,0,1.36),lighthouse(0,31,.62),book()]
  const names = ['星星','灯塔','书本']
  const correct = [1,0,2][attempt%3]
  const spots = [104,295,485].map((x,i)=>[x,243,names[i]+'邮筒'])
  const mail = envelope()+dot(0,1,17,'#226288')+at(0,1,signs[correct],.36)
  return {spots, correct, clue:'看看信封上的' + names[correct] + '，找一找同样的图案。',
    art:coast('post') + box(0,290,600,47,'#f8d592')+
      mascot('post',141,114,.71,-7)+
      layer('address-card',at(311,97,mail,1.69,6))+
      spots.map(([x,y],i)=>at(x,y,box(-70,-64,140,135,['#286e99','#cd4341','#197065'][i],19)+
        box(-59,-45,118,17,ink,7)+line('M-48 -44H48','#e9f9ff',3)+
        at(0,20,signs[i],.84)+layer('wrong-'+i,text(0,-74,'?',44,white))+
        picked(i,gleam(0,-30,.84)))).join('')+
      reveal(at(312,94,dot(0,0,65,'#fff6d9')+oval(0,0,57,57,'none','stroke="#c95040" stroke-width="3"')+
        text(0,-10,'海豹邮局',22,'#c95040')+line('M-42 0H42','#c95040',2)+text(0,29,'已投递',23,'#c95040'),1,-11)+
        at(454,94,plane(),1.03,-6)+spark(386,50,1.2))}
}

function code() {
  const pixel = ['00011111000','00111111100','01111111110','01121112110','01111111110','03111211130','01112121110','11111111111','10014441001','00111111100']
  const seal = pixel.map((row,y)=>[...row].map((v,x)=>v==='0'?'':box(117+14*x,82+y*14,14.3,14.3,[null,white,ink,'#ff937e','#4ed5b4'][v])).join('')).join('')
  return {choices:['}',')',']'],answer:')',clue:'开头是圆括号，结尾也要用圆括号。',
    art:box(0,0,600,336,sky)+stars(20)+box(0,262,600,78,'#25405f')+
      box(143,240,89,55,'#488798',8)+box(88,290,199,15,'#90bdc5',7)+
      box(28,40,340,228,'#91c9c2',16)+box(39,51,318,205,'#10304a',10)+
      repeat(3,i=>dot(59+i*16,67,5,[red,gold,'#5bcca0'][i]))+
      layer('prompt',text(165,160,'print("Hello, Seal!"',19,'#97f8d8','monospace')+
        box(291,130,30,43,'#ffdb70',4)+text(306,164,'?',31,ink,'monospace'))+
      mascot('code',476,198,.94,6) + reveal(seal+text(196,245,'Hello, Seal!',19,'#a2ffe3','monospace')+
        star(374,54,1.16)+spark(428,58,.88))}
}

function halloween() {
  const ghost = path('M-34 34V-4Q-34 -41 0 -41Q34 -41 34 -4V34L15 21L0 35L-16 22Z',white) +
    dot(-12,-3,5,ink)+dot(12,-3,5,ink)+oval(0,10,5,7,ink)
  const faces = [
    line('M-24 0Q-16 -12 -8 0M8 0Q17 -12 24 0M-13 10Q0 25 13 10',ink,4),
    dot(-16,-3,5,ink)+dot(16,-3,5,ink)+oval(0,12,7,8,ink),
    path('M-29 1L-19 -12L-7 1ZM29 1L19 -12L7 1ZM-22 10L-8 15L0 8L9 16L22 10Q0 33 -22 10',ink)
  ]
  return {choices:['眯眯笑','吃一惊','扮个鬼'],art:coast('halloween',true) + crescent(311,62,1.17)+
    path('M0 193Q160 254 309 224T601 205V340H0Z','#37274c')+
    reveal(repeat(3,i=>at(77+i*96,111-i%2*44,ghost,1-i*.15,-16+i*15))+
      repeat(6,i=>at(209+i*48,313,dot(0,0,11,i%2?red:gold)+path('M-21 -10L-10 0L-21 10ZM21 -10L10 0L21 10Z',cream),1,i*39)))+
    mascot('halloween',439,210,.91,-4)+at(190,216,pumpkin()+
      faces.map((art,i)=>picked(i,dot(0,2,48,glow)+art)).join(''),2.95)}
}

function eve() {
  const gifts = [shell(),fish(),bell()]
  const fire = repeat(5,i=>at(101+i*40,285,path('M0 0Q-43 -27 5 -83Q47 -8 0 0',i%2?'#ff6e2f':gold),1,(i-2)*7))
  return {choices:['贝壳','小鱼','铃铛'],art:box(0,0,600,336,sky)+
    box(38,93,300,227,'#ab4941',5)+
    repeat(7,i=>line(`M38 ${112+i*32}H338M${60+i%2*33} ${112+i*32}v31`,'#e68d63',4))+
    box(21,75,335,28,'#fcba66',8)+box(75,143,225,175,'#633448',19)+
    dot(182,249,119,glow)+fire+box(0,303,600,33,'#763c36')+
    pine(497,231,.82,true)+star(498,69,.72)+
    gifts.map((art,i)=>picked(i,at(288,113,art,.9,-13)+gleam(341,93,.73))).join('')+
    at(296,149,path('M-33 -17H35V67Q32 113 -15 106H-65Q-99 102 -85 65Q-81 52 -33 53Z','#da3443',ink)+
      box(-43,-25,86,33,white,7)+star(0,33,.82)+line('M-51 58L-47 101',cream,9),1,11)+
    oval(460,290,121,28,'#ffe6ae') + mascot('eve',466,225,.64,12)+
    text(532,151,'Z z',20,white)+
    reveal(repeat(7,i=>gleam(60+36*i,60-i%2*9,.38))+heart(383,169,1.07))}
}

const scenes = { seal, earth, books, museum, ocean, cat, post, code, halloween, eve }
export function story(id, attempt) {
  const scene = scenes[id](attempt)
  return { ...scene, art: svg(id, scene.art) }
}
