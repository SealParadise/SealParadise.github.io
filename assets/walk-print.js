import { savePNG, trailCode } from './paper.js'

// This is a snapshot taken at the click. A theme switch or a new walk while
// we wait for the QR sheet should not change the picture on the ticket.
async function flatten(map) {
  for (const link of map.querySelectorAll('a')) link.removeAttribute('href')
  map.style.width = '1600px'
  map.style.height = '1472px'
  const svg = new XMLSerializer().serializeToString(map)
  const image = new Image()
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await image.decode()
  return image
}

export async function souvenir(map, name, ids, stops) {
  const [chart, qr] = await Promise.all([flatten(map), trailCode(ids), document.fonts.ready])
  const paper = document.createElement('canvas')
  paper.width = 1800
  paper.height = 2400
  const c = paper.getContext('2d')
  const ink = '#22435a', blue = '#407686', red = '#b7412d'
  const sans = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
  const serif = '"Songti SC",STSong,"Noto Serif CJK SC",SimSun,serif'
  function text(value, x, y, font, width, color = ink, align = 'left') {
    c.fillStyle = color
    c.textAlign = align
    c.textBaseline = 'middle'
    c.font = font
    c.fillText(value, x, y, width)
  }
  function line(from, to, y, color = blue) {
    c.strokeStyle = color
    c.beginPath()
    c.moveTo(from, y)
    c.lineTo(to, y)
    c.stroke()
  }
  function circle(x, y, r, color) {
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    if (color) {
      c.fillStyle = color
      c.fill()
    } else c.stroke()
  }

  c.fillStyle = '#fff9e9'
  c.fillRect(0, 0, 1800, 2400)
  c.lineWidth = 4
  c.strokeStyle = '#bfa275'
  c.strokeRect(43, 43, 1714, 2314)
  for (let i = 0; i < 26; i++) {
    c.beginPath()
    c.strokeStyle = i % 2 ? '#dc7b59' : '#518ca1'
    c.lineWidth = 41
    c.moveTo(70 + i*66, -18)
    c.lineTo(45 + i*66, 21)
    c.moveTo(70 + i*66, 2379)
    c.lineTo(45 + i*66, 2418)
    c.stroke()
  }

  text('海风岬散步图', 115, 175, '800 101px '+serif, 820)
  text(name, 1400, 176, '650 55px '+serif, 485, blue, 'right')
  c.save()
  c.translate(1577, 176)
  c.rotate(-.16)
  c.lineWidth = 6
  c.strokeStyle = red
  circle(0, 0, 103)
  c.lineWidth = 2.5
  circle(0, 0, 92)
  text('海风岬', 0, -38, '700 31px '+sans, 152, red, 'center')
  text('散 步 纪 念', 0, 46, '600 22px '+sans, 154, red, 'center')
  c.lineWidth = 4
  for (let i = -1; i <= 1; i++) {
    c.beginPath()
    for (let x = -70; x <= 70; x++) c.lineTo(x, i*13 + Math.sin(x/10)*5 + 3)
    c.stroke()
  }
  c.restore()
  c.save()
  c.beginPath()
  c.roundRect(100, 305, 1600, 1472, 34)
  c.clip()
  c.drawImage(chart, 100, 305, 1600, 1472)
  c.lineWidth = 8
  c.strokeStyle = '#365c6470'
  c.stroke()
  c.restore()

  c.lineWidth = 3
  c.setLineDash([6, 13])
  line(105, 1695, 1835, '#c9b893')
  c.setLineDash([])
  for (const [i, stop] of stops.entries()) {
    const y = 1927 + i * 112
    circle(155, y, 36, red)
    text(i+1, 155, y+1, '800 45px Nunito, sans-serif', 56, '#fff8de', 'center')
    text(stop.name, 230, y, '700 48px ' + sans, 220)
    text(stop.hint, 495, y, '400 40px ' + sans, 790, '#435967')
  }
  c.fillStyle = 'white'
  c.fillRect(1361, 1872, 334, 330)
  qr(c, 1690, 2036, 324)
  text('扫码走这条路', 1528, 2234, '550 31px ' + sans, 316, ink, 'center')
  c.lineWidth = 2
  line(105, 1271, 2246, '#c9b893')
  text('SealParadise', 111, 2297, '900 43px Nunito, sans-serif', 580, blue)
  const host = new URL(document.querySelector('link[rel=canonical]').href).host
  text(host + '/walk/', 1271, 2297, '600 34px Nunito, sans-serif', 775, blue, 'right')
  await savePNG(paper, '海风岬散步图 · ' + name)
}
