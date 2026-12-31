// The plate and the drawing stay in this browser. Only the article URL
// printed on the stub is encoded in its QR code.
import { articleCode, savePNG } from './paper.js'

async function expose(id) {
  const defs = new XMLSerializer().serializeToString(document.querySelector('.rail-plates defs'))
  const picture = new Image()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="768" viewBox="0 0 800 480">
    ${defs}<use href="#rail-view-${id}"/></svg>`
  picture.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await picture.decode()
  return picture
}

const pine = '#195b5b', paper = '#fff8e6', red = '#b74424', rule = '#bb9566'
const serif = '"Songti SC",STSong,"Noto Serif CJK SC",SimSun,serif'
const sans = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'

function stock(c) {
  c.fillStyle = paper
  c.fillRect(0, 0, 1800, 1220)
  c.fillStyle = pine
  c.fillRect(0, 0, 1800, 112)
  c.fillRect(0, 1196, 1800, 24)
  c.fillStyle = '#e9bb76'
  c.fillRect(0, 112, 1800, 6)
  c.fillRect(0, 1188, 1800, 8)
  c.lineWidth = 4
  c.strokeStyle = rule
  c.setLineDash([13, 14])
  c.beginPath()
  c.moveTo(1396, 0)
  c.lineTo(1396, 1220)
  c.stroke()
  c.setLineDash([])
  c.save()
  c.globalCompositeOperation = 'destination-out'
  for (const y of [0, 1220]) {
    c.beginPath()
    c.arc(1396, y, 34, 0, Math.PI * 2)
    c.fill()
  }
  c.restore()
}

// The conductor's punch cuts all the way through the PNG.
function punch(c) {
  c.save()
  c.translate(1212, 1060)
  c.rotate(-.18)
  c.fillStyle = c.strokeStyle = red
  c.lineWidth = 5
  for (const radius of [88, 78]) {
    c.beginPath()
    c.arc(0, 0, radius, 0, Math.PI * 2)
    c.stroke()
    c.lineWidth = 2
  }
  c.textAlign = 'center'
  c.font = '800 27px ' + serif
  c.fillText('小白验票', 0, 37)
  c.lineWidth = 6
  c.lineJoin = 'round'
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI / 5, r = i % 2 ? 17 : 36
    c.lineTo(Math.sin(angle) * r, -19 - Math.cos(angle) * r)
  }
  c.closePath()
  c.stroke()
  c.globalCompositeOperation = 'destination-out'
  c.fill()
  c.restore()
}

export async function print(note, drawing) {
  const { station, name, no } = note.dataset
  const [plate, qr] = await Promise.all([
    expose(station), articleCode(note.querySelector('.rail-reading').href), document.fonts.ready
  ])
  const sheet = document.createElement('canvas')
  sheet.width = 1800
  sheet.height = 1220
  const c = sheet.getContext('2d')
  stock(c)
  c.save()
  c.translate(58, 162)
  c.beginPath()
  c.roundRect(0, 0, 1280, 768, 20)
  c.clip()
  c.drawImage(plate, 0, 0)
  if (drawing) {
    // Wiping makes the condensation transparent, never the landscape below.
    const pane = document.createElement('canvas')
    pane.width = 1280
    pane.height = 768
    const pen = pane.getContext('2d')
    pen.scale(1.6, 1.6)
    drawing(pen)
    c.drawImage(pane, 0, 0)
  }
  c.restore()

  c.textBaseline = 'middle'
  c.fillStyle = paper
  c.font = '700 47px ' + serif
  c.fillText('海风岬铁道  ·  海风慢车', 58, 57)
  c.textAlign = 'right'
  c.font = '900 48px Nunito,sans-serif'
  c.fillText('SealParadise', 1338, 56)
  c.textAlign = 'center'
  c.font = '700 41px Nunito,' + sans
  c.fillText('01 A   靠窗', 1598, 56)

  c.fillStyle = pine
  c.font = '800 65px ' + serif
  c.fillText(name, 1598, 308)
  c.fillStyle = red
  c.font = '900 44px Nunito,' + sans
  c.fillText(station === 'night' ? no : 'No. ' + no, 1598, 215)
  c.fillStyle = pine
  c.font = '800 40px Nunito,sans-serif'
  c.fillText(note.querySelector('time').textContent, 1598, 395)
  c.fillStyle = rule
  c.fillRect(1445, 468, 306, 3)
  c.font = '650 31px ' + sans
  c.fillStyle = pine
  c.fillText('扫码读原文', 1598, 552)
  const square = document.createElement('canvas')
  square.width = square.height = 312
  qr(square.getContext('2d'), null, 156, 312)
  c.drawImage(square, 1442, 619)
  c.font = '700 32px ' + serif
  const title = note.querySelector('.rail-reading strong span')
  const parts = [...title.childNodes].map(n => n.textContent).filter(Boolean)
  for (const [i, part] of parts.entries()) {
    c.fillText(part, 1598, 1015 + (i - (parts.length - 1) / 2) * 44, 344)
  }
  c.fillStyle = red
  c.font = '800 25px Nunito,sans-serif'
  c.fillText('sealparadise.github.io/train/', 1598, 1126)
  c.textAlign = 'left'
  c.fillStyle = pine
  c.font = '800 54px ' + serif
  c.fillText(note.querySelector('h2').textContent, 58, 996)
  c.font = '500 37px ' + sans
  for (const [i, line] of note.querySelector('p').textContent.split('\n').entries()) {
    c.fillText(line, 59, 1073 + i * 54, 1024)
  }
  punch(c)
  await savePNG(sheet, '海风慢车 · ' + name + (drawing ? ' · 雾窗留画' : ''))
}
