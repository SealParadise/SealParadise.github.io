// A full sheet of perforated commemoratives, ready to keep as a PNG.
const colours = {
  coast: ['#357790', '#c35343', '#fffaeb'],
  seasons: ['#34725f', '#bc5d35', '#f6fae9'],
  letters: ['#96516f', '#bf534b', '#fff5ed'],
  wonders: ['#535996', '#af4b66', '#f3f4ff'],
  all: ['#206e7b', '#b44841', '#fffbef']
}

export async function saveAlbum(records, { volume, name, line, volumes }) {
  await Promise.all([document.fonts.ready, ...records.map(({ picture }) => {
    picture.loading = 'eager'
    return picture.decode()
  })])
  const sheet = document.createElement('canvas')
  const all = volume === 'all'
  const cols = all ? 10 : 5
  sheet.width = all ? 3336 : 1800
  sheet.height = 440 + 365 * (records.length / cols)
  const c = sheet.getContext('2d')
  const ink = '#204861'
  const [blue, red, paper] = colours[volume]
  const original = volume === 'coast'
  const title = all ? (records.length === 60 ? '海风岬的六十枚邮票' : '海风岬的四十枚邮票')
    : original ? '海风岬的节日邮册' : '海风岬·' + name
  const song = '"Songti SC", "Noto Serif CJK SC", SimSun, serif'
  const sans = 'Nunito, "PingFang SC", sans-serif'

  function label(text, x, y, font, color = ink, align = 'center') {
    c.fillStyle = color
    c.font = font
    c.textAlign = align
    c.fillText(text, x, y)
  }
  function waves(x, y, n, size, color) {
    c.strokeStyle = color
    c.lineWidth = 3
    for (let i = 0; i < n; i++) {
      c.beginPath()
      c.moveTo(x, y)
      for (let j = 0; j < size; j++) c.quadraticCurveTo(x+j*30+15,y+(j%2?10:-10),x+j*30+30,y)
      c.stroke()
      y += 12
    }
  }

  c.fillStyle = paper
  c.fillRect(0, 0, sheet.width, sheet.height)
  for (let x = -24; x < sheet.width; x += 48) {
    c.fillStyle = x % 96 === 24 ? red : blue
    for (const y of [0, sheet.height - 14]) {
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x+24, y)
      c.lineTo(x+15, y+14)
      c.lineTo(x-9, y+14)
      c.fill()
    }
  }
  c.lineWidth = 2
  c.strokeStyle = '#c4bda6'
  c.strokeRect(36,42,sheet.width-72,sheet.height-84)
  label([...title].join(' '),sheet.width/2,158,'900 76px '+song)
  const count = String(records.length).split('').join(' ')
  label('S E A L P A R A D I S E     ·     '+count+'   S T A M P S',sheet.width/2,210,'800 24px '+sans,blue)
  const crests = all ? 31 : 11
  waves(107,139,3,crests,blue)
  waves(sheet.width-107-crests*30,139,3,crests,blue)
  c.save()
  c.translate(sheet.width-258,154)
  c.rotate(.2)
  c.fillStyle = paper
  c.strokeStyle = red
  for (const r of [79,68]) {
    c.beginPath()
    c.arc(0,0,r,0,2*Math.PI)
    c.fill()
    c.stroke()
  }
  label('海豹邮局',0,-12,'800 26px '+song,red)
  waves(-44,-2,1,3,red)
  label(original ? '四季留念' : name,0,31,'800 24px '+song,red)
  c.restore()

  // The complete print keeps the stamps in their original book order.
  if (all && records.length === 60) volumes.push(
    { volume: 'seasons', name: '春雨麦香' }, { volume: 'coast', name: '秋露冬雪' })
  volumes?.forEach(({ volume, name }, row) => {
    const center = 279 + row * 365 + 160
    const color = colours[volume][0]
    const first = center - (name.length-1)*25
    for (const [i, char] of [...name].entries()) {
      label(char,110,first+i*50+12,'900 34px '+song,color)
    }
    for (const offset of [-124,124]) {
      c.fillStyle = color
      c.beginPath()
      c.arc(110,center+offset,5,0,2*Math.PI)
      c.fill()
    }
  })

  function stamp(item, i) {
    c.save()
    c.translate((all ? 184 : 99) + i%cols*(all ? 304 : 330), 279 + Math.floor(i/cols)*365)
    c.beginPath()
    c.rect(0,0,282,320)
    function hole(x, y) {
      c.moveTo(x+4.3, y)
      c.arc(x, y, 4.3, 0, Math.PI*2)
    }
    for (let x=9; x<282; x+=12) { hole(x,0); hole(x,320) }
    for (let y=10; y<320; y+=12) { hole(0,y); hole(282,y) }
    c.fillStyle = 'white'
    c.shadowColor = '#80663759'
    c.shadowOffsetY = 5
    c.shadowBlur = 16
    c.clip(new Path2D('M0 0H282V320H0Z'))
    c.fill('evenodd')
    c.shadowColor = 'transparent'
    c.strokeStyle = '#c8c6b7'
    c.lineWidth = 1.6
    c.stroke()
    c.drawImage(item.picture,15,15,252,222)
    label(item.name,20,280,'900 32px '+song,ink,'left')
    label('海  豹  邮  局',21,301,'700 14px '+sans,blue,'left')
    label('80',260,293,'900 52px '+sans,red,'right')
    c.restore()
  }
  records.forEach(stamp)
  const foot = sheet.height - 96
  label('SealParadise',105,foot,'900 36px '+sans,ink,'left')
  label(line,sheet.width/2,foot,'600 33px '+song,blue)
  label(records.length+'  /  '+records.length,sheet.width-105,foot,'800 33px '+sans,red,'right')

  await saveSheet(sheet, title)
}

export async function saveSheet(sheet, title) {
  const blob = await new Promise(resolve => sheet.toBlob(resolve,'image/png'))
  if (!blob) throw Error('无法生成邮册')
  const link = document.createElement('a')
  link.download = title + '.png'
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
