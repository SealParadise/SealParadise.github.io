// A full sheet of perforated commemoratives, ready to keep as a PNG.
export async function saveAlbum(records) {
  await Promise.all([document.fonts.ready, ...records.map(({ picture }) => {
    picture.loading = 'eager'
    return picture.decode()
  })])
  const sheet = document.createElement('canvas')
  sheet.width = 1800
  sheet.height = 1170
  const c = sheet.getContext('2d')
  const ink = '#204861', blue = '#357790', red = '#c35343', paper = '#fffaeb'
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
  for (let x = -24; x < 1800; x += 48) {
    c.fillStyle = x % 96 === 24 ? red : blue
    for (const y of [0, 1156]) {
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
  c.strokeRect(36,42,1728,1086)
  label('海 风 岬 的 节 日 邮 册',900,158,'900 76px '+song)
  label('S E A L P A R A D I S E     ·     1 0   S T A M P S',900,210,'800 24px '+sans,blue)
  waves(107,139,3,11,blue)
  waves(1363,139,3,11,blue)
  c.save()
  c.translate(1542,154)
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
  label('四季留念',0,31,'800 24px '+song,red)
  c.restore()

  function stamp(item, i) {
    c.save()
    c.translate(99 + i%5*330, 279 + Math.floor(i/5)*365)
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
  label('SealParadise',105,1074,'900 36px '+sans,ink,'left')
  label('春天种的树，冬天挂满了星星。',900,1074,'600 33px '+song,blue)
  label('10  /  10',1695,1074,'800 33px '+sans,red,'right')

  const blob = await new Promise(resolve => sheet.toBlob(resolve,'image/png'))
  if (!blob) throw Error('无法生成邮册')
  const link = document.createElement('a')
  link.download = '海风岬的节日邮册.png'
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
