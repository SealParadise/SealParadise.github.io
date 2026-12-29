// Loaded only by “保存纸书签”. The printed code points to the public article.
// Notes, local reading position and browser storage never enter the picture.
import { articleCode, savePNG } from './paper.js'

const pen = '"Songti SC", STSong, "Noto Serif CJK SC", SimSun, serif'
const sans = 'Nunito, "PingFang SC", "Microsoft YaHei", sans-serif'
const pine = '#1e584e', straw = '#ba874d', vermilion = '#ab4430'
const phrases = [
  ['没读完的这一页，', '明天还在。'],
  ['夹住一小片秋天，', '留到春天再看。'],
  ['我在书里折了一只船，', '等你来放它下水。'],
  ['慢慢读，', '雨还要下一会儿。']
]

function titleLines(ctx, title) {
  // Try balanced lines first. A particularly long title can use smaller
  // type, but the handwritten space below must stay clear.
  const chars = Array.from(title)
  for (let size = 48; size >= 32; size -= 2) {
    ctx.font = '800 ' + size + 'px ' + pen
    const lines = []
    let rest = chars
    while (rest.length && lines.length < 3) {
      const text = rest.join('')
      const ideal = Math.ceil(rest.length / Math.ceil(ctx.measureText(text).width / 466))
      let n = Math.min(rest.length, ideal)
      while (n > 1 && ctx.measureText(rest.slice(0, n).join('')).width > 466) n--
      if (n < rest.length && /[A-Za-z0-9]/.test(rest[n])) {
        let split = n
        while (split > 0 && /[A-Za-z0-9]/.test(rest[split - 1])) split--
        if (split > n / 2) n = split
      }
      lines.push(rest.slice(0, n).join(''))
      rest = rest.slice(n)
    }
    if (!rest.length) return lines
  }
  return [chars.slice(0, 14).join(''), chars.slice(14, 28).join(''), chars.slice(28, 41).join('') + '…']
}

export async function printBookmark({ cover, href, title, number, series, date }) {
  const image = new Image()
  image.src = cover
  const [qr] = await Promise.all([articleCode(href), image.decode(), document.fonts.ready])
  const page = document.createElement('canvas')
  page.width = 600
  page.height = 1800
  const c = page.getContext('2d')
  c.imageSmoothingQuality = 'high'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#fffaeb'
  c.fillRect(0, 0, 600, 1800)

  function line(x1, y, x2, width = 2, color = straw) {
    c.fillStyle = color
    c.fillRect(x1, y, x2 - x1, width)
  }
  function label(str, y, font, color = pine, x = 300, maxWidth = 476) {
    c.fillStyle = color
    c.font = font
    c.fillText(str, x, y, maxWidth)
  }
  function disk(x, y, radius, color) {
    c.beginPath()
    c.arc(x, y, radius, 0, Math.PI * 2)
    c.fillStyle = color
    c.fill()
  }
  for (const [offset, width, color] of [[24, 5, pine], [36, 2, straw]]) {
    c.strokeStyle = color
    c.lineWidth = width
    c.strokeRect(offset, offset, 600 - offset * 2, 1800 - offset * 2)
  }
  disk(300, 85, 18, straw)
  disk(300, 85, 12, 'white')
  label('奚 书 馆', 166, '900 58px ' + pen)
  for (const x of [80, 426]) {
    line(x, 165, x + 94)
    disk(x + 47, 166, 8, straw)
  }

  c.save()
  c.beginPath()
  c.roundRect(74, 237, 452, 342, [156,156,9,9])
  c.clip()
  const zoom = Math.max(452 / image.naturalWidth, 342 / image.naturalHeight)
  const w = zoom * image.naturalWidth, h = zoom * image.naturalHeight
  c.drawImage(image, 300 - w / 2, 408 - h / 2, w, h)
  c.restore()
  c.strokeStyle = straw
  c.lineWidth = 3
  c.beginPath()
  c.roundRect(65, 228, 470, 360, [165,165,18,18])
  c.stroke()
  label('Nº ' + number + '   ·   ' + date.replaceAll('-', '.'), 645, '800 31px ' + sans, vermilion)
  c.fillStyle = '#183b38'
  const lines = titleLines(c, title)
  for (const [i, text] of lines.entries()) {
    c.fillText(text, 300, 794 + (i - (lines.length - 1) / 2) * 66, 466)
  }
  label(series, 940, '600 28px ' + sans)
  line(90, 1001, 510)
  label('读到', 1070, '600 30px ' + pen, pine, 127)
  label('页', 1070, '600 30px ' + pen, pine, 483)
  line(182, 1090, 441, 2, '#a49773')
  const phrase = phrases[Number(number) % phrases.length]
  phrase.forEach((text, i) => label(text, 1192 + 55 * i, '600 36px ' + pen, '#6c5838'))
  for (let r = 0; r < 2; r++) {
    const y = 1332 + 17 * r
    c.strokeStyle = pine
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(240, y)
    for (let x = 240; x < 360; x += 30) c.quadraticCurveTo(x + 15, y + (x % 60 ? -12 : 12), x + 30, y)
    c.stroke()
  }
  qr(c, null, 1504, 240)
  label('扫码读原文', 1653, '550 28px ' + sans)
  label('SealParadise', 1710, '900 38px ' + sans)

  const safe = title.replace(/[\\/:*?"<>|]/g, '').slice(0, 55)
  await savePNG(page, '奚书馆-' + number + '-' + safe)
}
