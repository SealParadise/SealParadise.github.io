import { saveSheet } from './festival-album.js'
import { white, sky, sea, at, box, path, dot, bloom, spark, repeat,
  cloud, pine, lighthouse, svg } from './festival-drawing.js'
import { stem, swallow } from './festival-props.js'
import { guide } from './festival-term-art.js'

// An illustrated A4 calendar. Its days run from January to December, even
// though the four lines of the album start in spring and end in midwinter.
const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE',
  'JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER']
const colours = [
  ['#395d96','#e5ecf9'], ['#a54557','#ffebec'], ['#2b785a','#e0f1e2'],
  ['#397b6b','#e3f2e6'], ['#447332','#eef3d8'], ['#11767a','#ddf4ed'],
  ['#176690','#dff0fb'], ['#a34e36','#ffeadc'], ['#95601e','#fff0d3'],
  ['#aa462d','#ffe7d8'], ['#8b5468','#f7e6eb'], ['#50588e','#ecedff']
]

function banner() {
  const hill = path('M0 136Q81 91 184 140T445 144Q536 126 620 148Q789 76 948 142Q1069 84 1200 118V188H0Z','#70b2aa')+
    path('M0 151Q91 118 201 156Q331 113 464 161Q601 98 678 156Q832 119 879 156Q1100 88 1200 149V201H0Z','#448f96')
  const wave = path('M0 181Q135 167 282 186T545 183T840 196T1200 160V250H0Z','#fff9eb')
  const blossom = (x,y,s) => at(x,y,stem(0,12,.85)+bloom(0,0,1.1,'#ee7077'),s)
  const art = box(0,0,1200,230,sky)+dot(846,66,48,'#fff3b4')+
    cloud(859,97,.65)+cloud(559,34,.48)+cloud(1139,83,.94)+
    at(687,59,swallow(),.61,-10)+at(756,41,swallow(),.36,24)+hill+
    box(0,151,1200,92,sea)+repeat(30,i=>box((i*143)%1200,152+i*37%43,12+i%4*12,2,'#ffffff90',1))+
    path('M581 172Q633 119 730 129Q799 136 834 171Z','#498667')+
    lighthouse(720,134,.83)+pine(661,145,.29)+pine(678,145,.22)+
    guide('xiaohan',1010,134,.86,6)+
    path('M831 192Q1008 107 1216 170V236H822Z','#508768')+
    repeat(18,i=>blossom(855+i*21,186-i*(17-i)*.35-(i%3)*4,.34+i%4*.095))+
    wave+blossom(801,189,.51)+blossom(822,185,.34)+spark(587,83,.86,white)
  const image = new Image()
  const vector = svg('yushui',art).replace('viewBox="0 0 600 336"', 'width="2480" height="465" viewBox="0 0 1200 225"')
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(vector)
  return image
}

export async function saveCalendar(items, verse, year, dates) {
  const art = banner()
  await Promise.all([art.decode(), document.fonts.ready, ...items.map(({picture})=>{
    picture.loading = 'eager'
    return picture.decode()
  })])
  const sheet = document.createElement('canvas')
  sheet.width = 2480
  sheet.height = 3508
  const c = sheet.getContext('2d')
  const ink = '#173e56'
  const paper = '#fff9eb'
  const song = '"Songti SC", "Noto Serif CJK SC", SimSun, serif'
  const sans = 'Nunito, "PingFang SC", sans-serif'
  const byId = new Map(items.map(item=>[item.id, item]))
  const entries = [...dates].map(([id, md]) => ({ ...byId.get(id), day: md % 100 }))
  function text(value, x, y, font, color=ink, align='center') {
    c.font = font
    c.fillStyle = color
    c.textAlign = align
    c.fillText(value,x,y)
  }
  function tile(x,y,w,h,r,color) {
    c.fillStyle = color
    c.beginPath()
    c.roundRect(x,y,w,h,r)
    c.fill()
  }
  function circle(x,y,r,color) {
    c.beginPath()
    c.fillStyle = color
    c.arc(x,y,r,0,Math.PI*2)
    c.fill()
  }

  c.fillStyle = paper
  c.fillRect(0,0,sheet.width,sheet.height)
  c.drawImage(art,0,0)
  text(year,93,218,'900 173px '+sans,ink,'left')
  text('海风岬的二十四节气',571,179,'900 85px '+song,ink,'left')
  text('S E A L P A R A D I S E      ·      海  豹  邮  局',580,244,'800 33px '+sans,'#295d68','left')

  function stamp({picture,name,day}, x, color, tint) {
    tile(x-76,13,152,136,5,'#ffffff')
    for (let j = -67; j <= 67; j+=15) {
      for (const y of [13,149]) circle(x+j,y,3.3,tint)
    }
    for (let j=21; j<149; j+=15) {
      for (const dx of [-76,76]) circle(x+dx,j,3.3,tint)
    }
    c.drawImage(picture,x-66,23,132,116)
    text(day+' 日  '+name.replace('节',''),x,186,'800 32px '+sans,color)
  }

  function month(i) {
    const [color, tint] = colours[i]
    const terms = entries.slice(2*i,2*i+2)
    c.save()
    c.translate(88+(i%3)*780,450+Math.floor(i/3)*713)
    tile(0,0,744,682,28,'#e8e2d5')
    tile(0,0,744,676,28,'#fffef9')
    tile(0,0,744,208,28,tint)
    tile(0,169,744,39,0,tint)
    text(String(i+1).padStart(2,'0'),126,124,'900 112px '+sans,color)
    text('月',219,120,'800 44px '+song,color)
    text(months[i],143,175,'900 29px '+sans,color)
    stamp(terms[0],381,color,tint)
    stamp(terms[1],606,color,tint)
    const x = col => 78 + col*98
    const weekend = '#aa453c'
    for (const [j, label] of [...'一二三四五六日'].entries()) {
      text(label,x(j),261,'700 32px '+song,j>4 ? weekend : '#556e75')
    }
    tile(43,285,658,2,1,'#e0e8e5')
    const offset = (new Date(Date.UTC(year,i,1)).getUTCDay()+6)%7
    const length = new Date(Date.UTC(year,i+1,0)).getUTCDate()
    const weeks = Math.ceil((length+offset)/7)
    const gap = Math.min(76,350/weeks)
    for (let day=1;day<=length;day++) {
      const cell = offset+day-1
      const col = cell%7
      const y = 476+(Math.floor(cell/7)-(weeks-1)/2)*gap
      const term = terms.some(t=>t.day===day)
      if (term) circle(x(col),y,27,color)
      text(day,x(col),y+13,'800 37px '+sans,term ? white : col>4 ? weekend : ink)
    }
    c.restore()
  }
  for (let i=0;i<12;i++) month(i)

  text('SealParadise',88,3405,'900 46px '+sans,ink,'left')
  text(verse,1240,3403,'800 46px '+song,'#266859')
  circle(2035,3389,14,'#287869')
  text('节气日  ·  北京时间',2070,3402,'700 36px '+sans,'#355e66','left')
  for (let x=-16;x<sheet.width;x+=50) {
    c.fillStyle = x%100<0 || x%100>50 ? '#b44841' : '#206e7b'
    c.beginPath()
    c.moveTo(x,3489)
    c.lineTo(x+29,3489)
    c.lineTo(x+17,3508)
    c.lineTo(x-12,3508)
    c.fill()
  }
  await saveSheet(sheet, '海风岬·'+year+'年二十四节气')
}
