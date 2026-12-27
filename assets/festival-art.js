import { ink, cream, gold, red, white, sky, sea, glow, repeat, group,
  at, layer, path, line, oval, dot, box, spark, star, heart,
  bloom, ripple, svg, lantern, pup, cloud, stars, lighthouse, coast, pine,
  fireworks, crescent, bubble, coin, bunting } from './festival-drawing.js'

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
