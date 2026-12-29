// A souvenir chart built from the exact paths used in the telescope.
// The paper copy never invents unearned constellations.
import { savePNG } from './paper.js'

const cream = '#fff2ce', gold = '#f9d293', blue = '#a9c6ef'
const pen = '"Songti SC", STSong, "Noto Serif CJK SC", SimSun, serif'
const sans = 'Nunito, "PingFang SC", "Microsoft YaHei", sans-serif'

async function picture(src) {
  const image = new Image()
  image.src = src
  await image.decode()
  return image
}

function mapImage(chart, lit) {
  const svg = chart.querySelector('svg').cloneNode(true)
  for (const key of ['width', 'height']) svg.setAttribute(key, 440)
  if (!lit) {
    svg.querySelector('.star-ink').remove()
    svg.querySelector('.star-links').remove()
  }
  const source = new XMLSerializer().serializeToString(svg)
  return picture('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source))
}

export async function printSky(charts, album, index) {
  const chosen = charts[album.has(index) ? index : [...album].at(-1)]
  const [panorama, pictures] = await Promise.all([
    picture(document.querySelector('.sky-meadow img').src),
    Promise.all(charts.map((chart, n) => mapImage(chart, album.has(n)))),
    document.fonts.ready
  ])
  const date = new Date()
  const today = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(v => String(v).padStart(2, '0')).join('.')
  const sheet = document.createElement('canvas')
  const w = sheet.width = 1440
  const h = sheet.height = 2160
  const c = sheet.getContext('2d')
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.imageSmoothingQuality = 'high'
  const pi = Math.PI
  const cx = 720, cy = 883

  function label(text, x, y, font, color = cream, width = 660) {
    c.font = font
    c.fillStyle = color
    c.fillText(text, x, y, width)
  }
  function disk(x, y, r, fill, edge, width = 2) {
    c.beginPath()
    c.arc(x, y, r, 0, pi * 2)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (edge) {
      c.lineWidth = width
      c.strokeStyle = edge
      c.stroke()
    }
  }
  function star(x, y, r, fill = gold) {
    c.save()
    c.translate(x, y)
    c.beginPath()
    c.moveTo(r, 0)
    for (let i = 0; i < 4; i++) {
      c.quadraticCurveTo(r * .08, r * .08, 0, r)
      c.rotate(pi / 2)
    }
    c.fillStyle = fill
    c.fill()
    c.restore()
  }
  const sky = c.createRadialGradient(cx, cy, 40, cx, cy, 1000)
  sky.addColorStop(0,'#263f6a')
  sky.addColorStop(.57,'#112b55')
  sky.addColorStop(1,'#061832')
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  for (let i = 1; i <= 1450; i++) {
    const x = Math.abs(Math.sin(i * 41.3) * 43113) % w
    const y = Math.abs(Math.sin(i * 63.5) * 75129) % 1650
    c.globalAlpha = .17 + .41 * Math.sin(i * 3.634) ** 4
    disk(x, y, 1 + (i % 17) / 10, i % 5 ? '#dee7ff' : '#ffcf82')
  }
  c.globalAlpha = 1

  label('小海豹的星图', cx, 155, '800 72px ' + pen)
  label('SealParadise    ·    ' + today + '    ·    ' + album.size + ' / ' + charts.length, cx, 240, '700 30px ' + sans, blue)
  for (const x of [410,1030]) star(x, 153, 27)
  for (const x of [340,1100]) star(x, 153, 12, cream)
  c.setLineDash([3, 9])
  for (const r of [304, 321, 476, 606]) disk(cx, cy, r, null, '#a6c8f066')
  c.setLineDash([])
  disk(cx, cy, 313, null, '#e3c08277', 1.5)
  for (let i = 0; i < charts.length; i++) {
    const a = i * 2 * pi / charts.length - pi / 2 + pi / charts.length
    const x = cx + Math.cos(a) * 477, y = cy + Math.sin(a) * 477
    const lit = album.has(i)
    const color = lit ? gold : '#7289a9'
    disk(x, y, 132, '#10254a', color)
    disk(x, y, 123, null, '#a3c9ff55')
    c.drawImage(pictures[i], x - 124, y - 124, 248, 248)
    star(x, y - 132, 11, color)
    const text = lit ? charts[i].querySelector('h3').textContent : '·  0' + (i + 1) + '  ·'
    label(text, x, y + 164, '700 31px ' + pen, lit ? cream : blue)
  }
  // A crescent cut into the inner medallion.
  c.save()
  c.shadowBlur = 38
  c.shadowColor = '#ffe9a599'
  c.beginPath()
  c.arc(cx, cy - 138, 66, -.37, 1.5 * pi)
  c.bezierCurveTo(cx - 63, cy - 148, cx + 10, cy - 97, cx + 66 * Math.cos(.37), cy - 138 - 66 * Math.sin(.37))
  c.fillStyle = gold
  c.fill()
  c.restore()
  star(cx + 39,cy - 199,21)
  star(cx + 12,cy - 155,9,cream)
  label(chosen.querySelector('h3').textContent, cx, cy - 8, '800 49px ' + pen)
  chosen.querySelector('.star-story p').textContent.trim().split('\n').forEach((line, n) => {
    label(line, cx, cy + 74 + n * 49, '600 30px ' + pen, '#e4edfd', 481)
  })
  for (let n = -1; n <= 1; n++) star(cx + 44 * n, cy + 202, n ? 7 : 14, n ? cream : gold)

  const height = w * panorama.naturalHeight / panorama.naturalWidth
  c.drawImage(panorama, 0, h - height, w, height)
  const fade = c.createLinearGradient(0, h - height - 60, 0, h - height + 140)
  fade.addColorStop(0, '#06183200')
  fade.addColorStop(.30, '#061832')
  fade.addColorStop(1, '#06183200')
  c.fillStyle = fade
  c.fillRect(0, h - height - 60, w, 201)

  for (const [d, width] of [[32,3],[45,1.5]]) {
    c.strokeStyle = '#ffda95cc'
    c.lineWidth = width
    c.strokeRect(d, d, w - 2*d, h - 2*d)
  }
  for (const x of [45,w-45]) for (const y of [45,h-45]) star(x,y,22)
  await savePNG(sheet, '海风岬星图-' + today + '-' + album.size)
}
