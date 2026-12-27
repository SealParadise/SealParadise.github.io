// The object on each stamp also hangs from the cord on the coast.
import { ink, cream, gold, red, white, sky, sea, glow, repeat, group, at, path, line,
  oval, dot, box, spark, star, bloom, svg, pup, cloud, lighthouse, crescent } from './festival-drawing.js'
import { stem, sail, maple, yarn } from './festival-props.js'

export const drop = () => path('M0 -43C-9 -24 -30 -8 -30 9A30 30 0 0 0 30 9C30 -8 9 -24 0 -43',
  '#68d8ed', '#eefeff', 3) + line('M-18 10Q-18 23 -6 25M-7 -13L-12 -5', white, 5)

export const frog = () => oval(0,5,37,26,'#94d357', 'stroke="#226052" stroke-width="3"') +
  [-20,20].map(x=>dot(x,-15,16,'#226052')+dot(x,-15,13,'#99d956')+dot(x,-16,8,white)+dot(x,-15,5,ink)
    +dot(x+1,-17,1.8,white)+oval(x,10,7,4,'#ee957a')).join('') + line('M-11 7Q0 19 11 7',ink,3)
export const sun = () => repeat(12,i=>at(0,0,line('M0 -31V-40',gold,4),1,i*30)) +
  dot(0,0,25,'#ffb837') + dot(-5,-5,16,'#ffdb5c')
export const tea = () => line('M0 29V-10','#365e33',4) + stem(0,0,1.07) +
  path('M0 0Q-18 -24 1 -38Q16 -13 0 0','#c8e751','#4e8137',2) +
  path('M-1 9Q3 41 33 22Q18 8 -1 9','#63b853','#2f7450',2)
export function egg(i) {
  const shell = path('M0 -39C-27 -39 -49 36 0 36C49 36 27 -39 0 -39', ['#ed6351','#4ba5cd','#6974bc'][i], cream, 3)
  return shell + [bloom(0,1,.94,cream), line('M-23 -4Q-11 -15 0 -4T23 -4M-24 10Q-12 -1 0 10T24 10',white,5),
    star(0,1,.8)][i] + dot(-8,-26,3,white)
}
export function wheat(color = '#ffcf56') {
  return line('M0 39V-30','#97652f',3) + repeat(7,i=>{
    const x = i===6 ? 0 : i%2 ? 10 : -10
    return at(x,18-i*8,line('M0 -6L0 -19','#b47a29',1.8) +
      oval(0,0,6,11,color,'stroke="#ad7136" stroke-width="1.7"') + dot(-1,-4,2.3,'#fff3a4'),1,x*4)
  })
}
export const rice = () => path('M0 32Q-7 3 -36 -11Q-11 -13 0 11Q-12 -23 -5 -39Q6 -27 5 7Q16 -21 37 -25Q13 2 6 32',
  '#85d449','#326646',2.4)+line('M-32 32Q0 37 32 32',white,3)
export const firefly = () => dot(0,9,50,glow)+oval(0,4,16,27,ink)+oval(0,18,14,15,'#f9ff71')+
  [-1,1].map(d=>at(17*d,-10,oval(0,0,11,22,'#dbfffa','stroke="#74ceaf" stroke-width="2"'),1,d*39)).join('')+
  dot(0,-21,12,ink)+line('M-6 -22L-16 -35M6 -22L16 -35',ink)+dot(-3,-25,3,white)
export function ice(flavour) {
  return path('M-31 7Q-27 -38 0 -34Q30 -34 31 7',white,'#6c93b4',2) +
    path('M-31 2Q-32 -14 -21 -17Q-16 -36 1 -33Q25 -32 29 -5Q29 7 18 1Q12 16 4 0Q-9 3 -13 -6Q-23 9 -31 2',flavour) +
    dot(5,-32,8,red)+line('M5 -33Q5 -42 15 -43','#388459',3) +
    path('M-37 6H37Q31 30 9 31H-9Q-31 30 -37 6Z','#fff1d9',ink) +
    line('M-25 16H25M-15 33H15','#e66947',5)
}
export const pear = () => line('M-3 -18Q0 -38 12 -39','#74422c',5) +
  path('M2 -28Q10 -43 32 -31Q21 -18 2 -28','#53985a') +
  path('M0 -27C-21 -28 -11 -8 -25 2Q-41 38 0 36Q41 38 25 2C11 -8 21 -29 0 -27','#ffdb58','#a66322') +
  line('M-14 10L-17 17','#fff4b6',6) + dot(9,17,1.5,'#c78b2f') + dot(16,22,2,'#c78b2f')
export const goose = () => path('M-41 -12Q-23 0 -8 -3Q1 0 13 -10L31 -21Q28 14 -9 15L-34 14L-24 7Z',white,ink,2) +
  path('M-1 4Q-23 -7 -26 -33L-4 -26Q6 -14 8 -5Z','#a6cad9',ink,2) +
  dot(29,-18,9,ink) + dot(30,-20,2,white) + path('M37 -19L48 -13L35 -12Z','#fea44b')
export const persimmon = () => oval(0,3,33,28,'#ff693c','stroke="#b44029" stroke-width="2"') +
  oval(-4,3,23,27,'#fb8938') + line('M-15 -4Q-22 2 -17 11','#ffc767',5) +
  line('M0 -27L5 -37','#824930',6) + path('M0 -25L-27 -27L-18 -16L-5 -18L2 -11L12 -18L26 -16L18 -25Z','#506b39')
export const crystal = (color = white) => line('M0 0V-42M-10 -37L0 -28L10 -37M-11 -25L0 -16L11 -25',color,3.5)
export const snow = (color = white) => repeat(6,i=>at(0,0,crystal(color),1,60*i)) + dot(0,0,6,'#bfffff')
export const fire = () => path('M-24 -18Q-16 -9 -13 -11Q-4 -24 -10 -44Q14 -34 17 -8L24 -16Q41 32 1 34Q-38 33 -24 -18Z','#ff6742','#c94232',2) +
  path('M-9 2L-7 11Q7 -8 2 -19Q32 24 1 30Q-18 29 -9 2',gold)

function beanie(color) {
  return path('M-67 -55Q-60 -114 3 -111Q64 -110 66 -56Z',color,ink)+
    line('M-51 -86Q-3 -108 50 -86M-43 -88L-29 -81L-14 -96L0 -86L14 -96L29 -81L42 -89',cream,4)+
    box(-75,-70,150,24,color,11)+line('M-61 -55H61',cream,4)+dot(0,-119,13,cream)
}
const brim = (color) => path('M-76 -58L-5 -113L75 -58Z',color,ink,3) +
  line('M-4 -110L-31 -56M-3 -111L25 -57','#fff7af',2.6)+oval(0,-56,87,10,color,'stroke="#9e6632" stroke-width="3"')
const earWarmers = (color) => line('M-85 -22C-87 -124 88 -124 86 -22',ink,11) +
  [-86,86].map(x=>oval(x,-17,17,26,color,'stroke="#fff9d5" stroke-width="5"')).join('')
const berries = () => line('M-82 -45L-52 -92L-25 -95','#764137',6)+
  bloom(-42,-96,1,'#fc4c66')+bloom(-70,-60,.8,'#e53951')+dot(-65,-92,6,red)

// Emblem, scarf, headdress, smile.
const costumes = {
  yushui: [drop, '#159b95', () => path('M-68 -57Q-54 -117 0 -110Q53 -116 70 -57Z','#ffcb39','#b4722c')+
    oval(0,-57,84,12,gold,'stroke="#b4722c" stroke-width="3"') + at(46,-80,drop(),.42)],
  jingzhe: [frog,'#d85d3e', () => at(-5,-79,frog(),.94,-5),true],
  chunfen: [sun,'#7854a0',sunHat],
  guyu: [tea,'#428557', () => brim('#f3b953') + at(-50,-74,tea(),.67,-17),true],
  lixia: [()=>egg(0),'#35a0a7', () => at(-42,-78,egg(2),.85,-27)],
  xiaoman: [wheat,'#3d8e58', () => at(-53,-65,wheat(),.87,44)+at(-34,-72,wheat(),.67,63),true],
  mangzhong: [rice,'#d37536', () => brim('#ffdc79')],
  xiaoshu: [firefly,'#417fc7', () => at(-32,-81,firefly(),.72,-41)],
  dashu: [()=>ice('#f97476'),'#f48046', () => line('M-80 -19H80',ink,6)+
    [-35,35].map(x=>dot(x,-13,29,ink)+dot(x,-13,23,'#386e8b')+line(`M${x-16} -9l19 -18m-5 23l13 -13`,'#9ce9fc',5)).join(''),true],
  liqiu: [()=>maple('#fe8531'),'#ce6737', () => at(-43,-78,maple('#f27b32'),.94,23)],
  chushu: [()=>sail('#ffe767'),'#177aae', () => box(-61,-105,122,50,white,10) +
    oval(0,-54,74,11,'#185583') + line('M-60 -72H60',red,7)+at(0,-84,sail(),.42),true],
  bailu: [()=>drop()+lighthouse(0,25,.46),'#3e998d', () => stem(-41,-69,1.12)+at(-48,-81,drop(),.45)],
  qiufen: [pear,'#c84f4c', () => at(-35,-85,pear(),.67,-15),true],
  hanlu: [goose,'#cf8159', () => earWarmers('#9f86c2')],
  shuangjiang: [persimmon,'#a94d59', () => at(-42,-82,persimmon(),.86,-15),true],
  lidong: [yarn,'#3a91ab', () => beanie('#db6c48')],
  xiaoxue: [snow,'#9672bb', () => earWarmers('#c49dd9') + at(-64,-57,snow(),.58),true],
  daxue: [()=>dot(0,9,30,white)+dot(0,-17,22,white)+dot(-8,-20,2.8,ink)+dot(8,-20,2.8,ink)+
    line('M-15 -1H15L20 9',red,7)+dot(0,-13,4,'#ef8728'),'#238b91', () => beanie('#258c91')],
  xiaohan: [()=>bloom(0,0,1.97,'#ef415e'),'#e04658',berries],
  dahan: [fire,'#bf4942', () => beanie('#9d4563'),true]
}
function sunHat() {
  return at(-45,-71,sun(),.68)+crescent(43,-72,.62)
}
export function guide(id,x,y,size,tilt=0) {
  const [,scarf,hat,happy] = costumes[id]
  return at(x,y,pup('',scarf,happy)+hat(),size,tilt)
}
export function termStamp(id) {
  const [emblem] = costumes[id]
  const night = ['xiaoshu','hanlu','xiaoxue','dahan'].includes(id)
  const light = night ? crescent(-89,-63,.56)+spark(-105,-19,.43) :
    dot(-92,-57,28,'#ffedb2')+cloud(-92,-38,.35)
  const shore = ['daxue','xiaoxue','xiaohan','dahan'].includes(id) ? '#f6fbff' : '#d4faff'
  return svg(id,box(-126,-111,252,222,sky)+light+box(-126,21,252,95,sea)+
    path('M-131 8Q-74 -10 -20 14T138 3V28H-131Z','#24476744')+
    spark(45,-84,.55)+spark(98,26,.6)+guide(id,-28,29,.84,id.length%2 ? 6 : -6)+
    at(78,-36,dot(0,0,55,glow)+group('id="charm"',emblem()),.95,7)+
    path('M-132 87Q-109 74 -35 91T137 85V120H-132',shore)+
    line('M-107 96H-80M61 101H108',white,4),true)+'\n'
}
