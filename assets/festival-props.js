// Original props shared by the little plays and the printed stamps.
// Coordinates in this file are relative to the centre of each object.
import { ink, cream, gold, red, white, sky, sea, glow, repeat, group, at, layer,
  path, line, oval, dot, box, spark, star, heart, bloom, ripple, svg, lantern, pup, cloud,
  lighthouse, crescent } from './festival-drawing.js'

export const text = (x, y, copy, size, color = ink, font = 'sans-serif') =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="700" fill="${color}">${copy}</text>`
export const reveal = content => layer('fest-reveal', content)
export const until = (step, content) => layer('until-' + step, content)
export const after = (step, content) => layer('after-' + step, content)
export const changed = (i, from, to) => layer('first-' + i, from) + layer('then-' + i, to)
export const picked = (i, content) => layer('then-' + i, content)
export const windowSnow = () => repeat(35, i => dot((71 * i + 29) % 600, (37 * i * i + i * 15) % 220, 1 + i % 4, '#ffffffad'))
export const gleam = (x, y, r = 1) => at(x, y, dot(0, 0, 59, glow) + spark(0, 0, 1.6, white), r)
export const stem = (x, y, r = 1) => at(x, y,
  path('M0 8Q-29 12 -30 -14Q-4 -19 0 8M0 8Q3 -23 34 -21Q31 8 0 8', '#5ca767', '#377151', 2) +
  line('M-20 -7L0 9L21 -11', '#b7de7b', 3), r)

export function bowl(fill = '#b04353') {
  return path('M-40 -6Q-39 21 -12 26H12Q39 21 40 -6', '#fff7de', ink) +
    box(-14, 25, 28, 5, '#376887', 2) + oval(0, -6, 40, 13, cream, `stroke="${ink}" stroke-width="3"`) +
    oval(0, -5, 35, 9, fill) + line('M-29 11Q0 25 29 11', '#3694ac', 4)
}
export const dumpling = () => path('M-37 4Q-35 -15 -21 -12Q-13 -27 -1 -17Q14 -27 20 -13Q37 -12 38 9Q1 35 -37 8Z', '#fff7d8', '#b27343') +
  line('M-20 -12L-15 -2M0 -17V-6M20 -13L14 -2', '#edbc78', 4)

export const sail = (cloth = cream) => path('M-42 11H42L24 31H-22Z', '#ad5738', ink) +
  line('M-37 14H37', gold, 4) + line('M-5 10V-35', ink, 4) +
  path('M-11 -28L-37 4H-11Z', white) + path('M2 -34L34 4H1Z', cloth)
export const swanKite = () => path('M0 -26L37 -3L0 30L-37 -3Z', '#f37360', '#a64347') +
  path('M0 -26V-4H-37ZM0 -4H37L0 30', gold) + line('M0 -26V30M-37 -3H37', cream, 2) +
  path('M0 30L-14 28L-7 42L0 31L11 40L13 25Z', '#468cab')
export const swallow = () => path('M-36 -20Q-10 -20 1 -5Q17 -23 37 -16Q11 -8 8 4L21 20L1 12L-17 21L-7 4Q-13 -7 -36 -20', ink) +
  path('M-4 2L0 -7L6 2L1 9Z', white)
export const lotus = () => repeat(5, i => at(0, 17,
  path('M0 1Q-21 -12 0 -42Q19 -11 0 1', i % 2 ? '#ff7e90' : '#ffb3ad', '#ffddbf', 1.6), 1, 42 * (i - 2))) +
  oval(0, 15, 15, 6, '#ffe37e')
export const maple = (c = '#e86a37') => path('M0 -39L8 -21L17 -26L14 -6L29 -19L31 -9L42 -7L27 6L33 11L6 16L1 29L-3 16L-34 11L-27 6L-42 -7L-31 -9L-29 -19L-14 -6L-17 -26L-8 -21Z', c) +
  line('M0 35V-19M0 8L-20 -5M0 8L22 -6', '#ffc96e', 3)
export const carnation = (color = '#d83a55') =>
  stem(0, 34, .83) + repeat(9, i => at(0, 0, oval(0, -20, 12, 17, color), 1, 40*i)) +
  repeat(7, i => at(0, 0, oval(0, -13, 11, 13, '#ff8282'), 1, 51*i)) + bloom(0, 0, .8, '#ffe5bd')
export const plane = () => path('M-44 -3L42 -27L-6 34L-13 10Z', white, '#9b694f', 2) +
  path('M-13 10L42 -27L3 10L-6 34', '#ffc576') + path('M-7 34L0 8L9 16Z', '#ca664d') +
  path('M-2 8L42 -27L32 29Z', '#fff0bc', '#cc8257', 2)
export const fish = (c = '#ff9554') =>
  path('M-22 0L-45 -20L-41 19Z', c, ink, 2) + path('M-16 -14L-7 -31L11 -15', '#d7554c') +
  oval(4, 0, 33, 21, c, `stroke="${ink}" stroke-width="2.5"`) +
  path('M-11 -19Q-19 0 -9 19L4 21Q-7 4 1 -21Z', cream) + dot(22, -3, 5, ink) + dot(23, -5, 1.6, white)
export const soda = (c = '#ff9b4e') => line('M5 -16L19 -39L34 -39', white, 5) +
  path('M-23 -21H24L16 35H-16Z', '#e7fcff', ink) + path('M-19 -11H19L13 31H-13Z', c) +
  dot(-5, 4, 3, white) + dot(6, 19, 3, white) + dot(-16, -21, 11, '#ffda4f') + dot(-16, -21, 8, '#ff9f31')
export const globe = () => dot(0, 0, 36, '#329add') +
  path('M-35 -6L-24 -21L-13 -28L-4 -20L-13 -6L0 3L-7 10L-10 27L-19 13L-25 1ZM9 -31L25 -21L33 -3L22 4L16 -2L6 -8L13 -14ZM7 16L28 9L22 24L7 32Z', '#a2d87a') +
  oval(0, 0, 36, 36, 'none', 'stroke="#d8fbff" stroke-width="3"') + line('M-26 -10L-21 -18L-15 -22', white, 4)
export const book = () => path('M0 -15L-39 -24V22L0 32L39 22V-24Z', '#cc4f56', ink, 3) +
  path('M-33 -29Q-14 -31 0 -18Q13 -31 33 -29V16Q9 17 0 25Q-12 16 -33 16Z', cream) +
  line('M0 -17V24M-24 -14L-9 -8M-24 -4L-9 2M10 -9L23 -14M10 1L23 -4', '#bd8657', 3)
export const shell = () => path('M-30 21Q-46 -6 -21 -27Q6 -47 30 -23Q51 5 24 26Q4 42 -20 28Z', '#ffbe72', '#ae633e', 3) +
  line('M-30 21C1 49 49 4 18 -18Q-2 -32 -14 -11C-29 13 9 21 11 2Q12 -9 1 -6Q-4 -5 -1 0', '#9c5036', 4) +
  line('M-20 5L-35 1M-16 -13L-29 -19M-4 -21L-8 -33M16 -19L22 -27M27 -7L36 -13M28 5L36 7M19 20L24 26', '#fff3c9', 3)
export const envelope = () => box(-39, -26, 78, 52, '#fff4d6', 5) +
  line('M-37 23L0 -4L37 23M-37 -24L0 7L37 -24', '#cc8b65', 3) + heart(0, 4, .7)
export const bell = () => dot(0, -22, 9, '#f9af38') + dot(0, 24, 9, '#b67928') +
  path('M-31 22Q-23 17 -21 -4C-17 -40 17 -40 21 -4Q23 17 31 22Z', gold, '#ae6633') +
  line('M-9 -11Q-15 -4 -13 3M-24 16H24', '#fff4ac', 4)
export const pumpkin = () => path('M-6 -21L-4 -40L8 -44L14 -21', '#479260') +
  repeat(3, i => oval(19 * (i - 1), 3, 21, 27, i === 1 ? '#ffb33f' : '#ef762e', 'stroke="#ce4c28" stroke-width="2"'))
export const yarn = () => dot(0, 0, 31, '#ee6891') +
  line('M-29 -9Q-12 18 24 17M-30 2Q-16 25 11 26M-21 -23Q-17 -1 28 8M-10 -15Q1 -27 12 -27M-3 -7Q12 -22 21 -19M9 -3Q21 -11 27 -10', '#ffb2bb', 4) +
  line('M-20 19Q-45 22 -42 40', '#c24461', 4)
export const flipper = () => oval(0, 10, 28, 22, '#fff7e2') + repeat(3, i => oval((i-1)*20, -18+5*Math.abs(i-1), 8, 11, white))
export const cursor = () => box(-41, -30, 82, 60, '#13344f', 7) +
  box(-38, -27, 76, 12, '#80c7cc', 4) + dot(-29, -21, 3, red) + dot(-21, -21, 3, gold) +
  line('M-17 -3L-29 8L-16 18M17 -3L29 8L16 18M6 -8L-6 22', '#8cf8cd', 4)

function glasses() {
  return [-38, 38].map(x => oval(x, -11, 30, 25, '#dbf6ff2e', `stroke="${ink}" stroke-width="5"`) +
    line(`M${x-19} -19l8 -6`, white, 4)).join('') + line('M-8 -13H8M-69 -15L-89 -23M69 -15L89 -23', ink, 5)
}
function cap(color) {
  return path('M-66 -55Q-55 -120 6 -111Q61 -111 69 -51Z', color, ink) +
    box(-75, -69, 150, 27, color, 9) + line('M-68 -49H68', cream, 4) + dot(2, -117, 17, cream)
}
function uniform() {
  return path('M-67 -52L-81 -95Q-8 -119 81 -95L62 -49', '#226891', ink) +
    oval(0, -53, 73, 13, ink) + line('M-67 -67H67', gold, 4) + at(0, -83, envelope(), .44)
}
function catEars() {
  return path('M-82 -38L-70 -112L-19 -78M18 -79L70 -112L82 -38', '#ffc079', ink) +
    path('M-74 -61L-65 -98L-42 -81M42 -81L65 -98L74 -61', '#ee8a84')
}
function workHat() {
  return path('M-65 -58Q-58 -116 0 -109Q54 -112 65 -58Z', gold, '#9c5c25') +
    box(-12, -115, 24, 55, '#ffa137', 6) + box(-79, -65, 158, 15, '#ffc02d', 6) +
    line('M-48 -75Q-42 -90 -26 -94', white, 5)
}
function costume(id) {
  switch (id) {
    case 'laba': case 'winter': return cap(id === 'laba' ? '#e8514e' : '#508ad4')
    case 'seal': return repeat(5, i => dot(-50 + 24*i, -45 - (i%2)*17, 5 + i%3, '#8195a7'))
    case 'longtaitou': return line('M-46 -55L-67 -115M-53 -81L-83 -93M46 -55L67 -115M53 -81L83 -93', gold, 12) + dot(0,-62,13,red)
    case 'lichun': return stem(0, -87, 1.35) + bloom(-27, -74, .65, '#ff98a8')
    case 'teacher': case 'books': return glasses() + at(-16, -73, oval(0, 0, 65, 24, id === 'teacher' ? '#366982' : '#b45b59') + dot(-7, -25, 8, gold), 1, -13)
    case 'women': return glasses() + star(63,-53,.8)
    case 'labor': return workHat()
    case 'post': return uniform()
    case 'youth': return line('M-85 -33Q-4 -74 84 -33M68 -40L118 -92M69 -41L126 -49', '#ee5b50', 13) + star(8,-53,.54)
    case 'chongyang': return glasses() + at(-51,-56,maple(),.65,-20)
    case 'cat': return catEars()
    case 'ocean': return box(-78,-39,156,52,'#57cdf940',24) + line('M-79 -21Q-6 -89 81 -24M70 -44H94V-107H82','#1c758f',10) + line('M-78 -18Q-74 19 -22 4L0 -5L22 4Q74 19 78 -18','#1c758f',5)
    case 'code': return line('M-90 -3Q-99 -102 0 -103Q100 -105 90 -3',ink,14) +
      [-1,1].map(d=>oval(d*89,0,18,32,'#25cbbf',`stroke="${ink}" stroke-width="4"`)).join('') + line('M77 19L57 38H30',ink,6)
    case 'earth': return at(-54, -58, globe(), .59)
    case 'halloween': return at(0,-59,path('M-55 0L-20 -78L46 -62L3 -52L55 0', '#563659',ink) +
      line('M-41 -19L42 -19','#ff9237',13)+oval(0,0,84,12,'#392954')+star(7,-18,.57),1,7)
    case 'friendship': return at(-50,-55,soda(),.55,-22)
    case 'mother': return at(-55,-55,carnation(),.64,-25)
    default: return ''
  }
}

// Hat, scarf and expression stay consistent between the scene and its stamp.
const outfits = {
  laba: ['', '#e19534'], xiaonian: ['spring', '#f45753'], lichun: ['', '#86bd4c', true],
  longtaitou: ['', '#009587'], shangsi: ['qixi', '#db5596'], qingming: ['dragon', '#418e86'],
  summer: ['tree', '#18a1c1', true], zhongyuan: ['moon', '#a780cb'], chongyang: ['', '#d0652f', true],
  winter: ['', '#ec5964'], valentine: ['qixi','#ea4e6f',true], women: ['', '#7859b5'],
  april: ['kids', '#54a4db', true], labor: ['', '#24869a'], youth: ['', '#db5347', true],
  mother: ['', '#b23c66', true], father: ['tree', '#178e88'], friendship: ['', '#fc784f', true],
  teacher: ['', '#3189a2'], thanks: ['moon', '#b33c3c'], seal: ['', '#5888bd'], earth: ['', '#51b388'],
  books: ['', '#984f60'], museum: ['tree', '#438579'], ocean: ['', '#f07c30'],
  cat: ['', '#e47835', true], post: ['', '#db4f45'], code: ['', '#24a78e'], halloween: ['', '#f78239'],
  eve: ['christmas', '#1b8e6b', true]
}
export function mascot(id, x, y, scale, angle = 0) {
  const [hat, scarf, smile] = outfits[id]
  return at(x, y, pup(hat, scarf, smile) + costume(id), scale, angle)
}

// The large motif on the right of each stamp is also an object in the story.
const emblems = {
  laba: () => bowl() + dot(8,-5,6,cream) + dot(-8,-4,5,red),
  xiaonian: () => lantern(0,-10,.6), lichun: () => bloom(0,0,1.9,'#ff90a7'),
  longtaitou: () => at(0,0,path('M2 -36L-30 8H-3L-12 40L32 -11H7L21 -36Z',gold,cream,2)),
  shangsi: () => sail('#fb8f98') + bloom(-9,-12,.73,'#ffbed7'),
  qingming: swanKite, summer: () => dot(0,0,37,'#fff9ce') + dot(0,0,31,'#63b547') +
    path('M-29 -9H29A30 30 0 1 1 -29 -9Z','#f75361') + dot(-13,4,3,ink)+dot(12,4,3,ink)+dot(0,15,3,ink),
  zhongyuan: () => lotus() + dot(0,-25,11,gold), chongyang: maple, winter: dumpling,
  valentine: () => heart(0,0,1.98), women: () => star(0,0,1.58), april: () => fish('#fc9c35'),
  labor: () => at(0,0,box(-6,-12,12,58,'#875136',4)+box(-34,-29,68,26,'#deecf8',5)+box(-16,-29,19,26,'#819eb7'),1,30),
  youth: plane, mother: carnation, father: fish, friendship: soda, teacher: () => book()+star(15,-3,.52),
  thanks: () => maple('#f79933'), seal: flipper, earth: globe, books: book, museum: shell,
  ocean: () => oval(0,0,25,28,'#7cbe60')+dot(0,-32,13,'#b3dc77')+
    repeat(4,i=>at(i%2?22:-22,i<2?-15:16,oval(0,0,14,8,'#abdc6b'),1,i%3?-39:39))+
    path('M0 -17L16 -6L10 14H-10L-16 -6Z','#337c5e'), cat: yarn, post: envelope, code: cursor,
  halloween: () => pumpkin()+path('M-24 -1L-14 -13L-7 0ZM24 -1L14 -13L7 0ZM-21 9Q0 20 21 9Q3 34 -21 9',ink),
  eve: bell
}

const atNight = new Set(['laba','zhongyuan','women','earth','books','code','halloween','eve'])
export function newStamp(id) {
  const night = atNight.has(id)
  const winter = ['laba','winter','april','seal','eve'].includes(id)
  const scene = night ? crescent(-86, -62, .58) + spark(-107, -17, .65) :
    dot(-85, -55, 31, '#ffebad') + cloud(-96,-38,.35)
  return svg(id, box(-126,-111,252,222,sky) + scene +
    (id === 'post' ? lighthouse(-101,18,.79) : '') +
    box(-126,26,252,90,sea) + spark(45,-84,.61) + spark(96,33,.79) +
    mascot(id,-24,30,.82,id.length%2 ? 6 : -6) +
    at(80,-36,dot(0,0,57,glow) + group('id="charm"',emblems[id]()),1.01,-8) +
    path('M-130 89Q-94 77 -52 94T35 91T130 94V117H-130',winter ? '#fff9ed' : '#c6f8ff') +
    ripple(-68,97,.6) + ripple(74,96,.6),true) + '\n'
}
