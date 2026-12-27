// Use the same logical layout for the screen and the 1600-pixel print.
// Only the live preview needs a separate canvas for the postmark animation.
const pen = '"Kaiti SC", STKaiti, KaiTi, "Songti SC", "Noto Serif CJK SC", serif'
const type = 'Nunito, "PingFang SC", "Microsoft YaHei", sans-serif'
const ink = '#223f55'
const blue = '#37657c'
const red = '#b83e2f'
const paper = '#fffbef'
const segmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('zh', { granularity: 'grapheme' }) : null

function lettering(c, text, x, y, font, color = ink, align = 'left', maxWidth = 720) {
  c.font = font
  c.fillStyle = color
  c.textAlign = align
  c.fillText(text, x, y, maxWidth)
}

function wrap(c, message, maxWidth) {
  const lines = []
  for (const paragraph of message.split('\n')) {
    // Balance short paragraphs. A little tighter spacing is preferable to
    // leaving one character or a closing punctuation mark on its own line.
    const width = c.measureText(paragraph).width
    if (width <= maxWidth * 1.085) {
      lines.push(paragraph)
      continue
    }
    const target = Math.min(maxWidth * 1.04, width / Math.ceil(width / maxWidth) + c.measureText('。').width * .8)
    const chars = segmenter ? Array.from(segmenter.segment(paragraph), s => s.segment) : [...paragraph]
    let line = ''
    for (const char of chars) {
      const next = c.measureText(line + char).width
      if (line && next > target && !(next < maxWidth * 1.1 && /^[，。！？；、）》”’.,!?]/.test(char))) {
        lines.push(line)
        line = ''
      }
      line += char
    }
    lines.push(line)
  }
  return lines
}

function waves(c, x, y, size, count) {
  for (let row = 0; row < count; row++) {
    c.beginPath()
    c.moveTo(x, y)
    for (let i = 0; i < 4; i++) {
      c.quadraticCurveTo(x + (i + .5) * size, y + (i % 2 ? size : -size) * .46, x + (i + 1) * size, y)
    }
    c.stroke()
    y += size * .62
  }
}

function postage(c, image, fish, x, y, scale) {
  c.save()
  c.translate(x, y)
  c.rotate(.075)
  c.scale(scale, scale)
  // Clip small half circles out of each edge of the printed stamp.
  c.fillStyle = '#d8cbb5'
  c.fillRect(2, 3, 94, 105)
  c.beginPath()
  c.rect(0, 0, 96, 108)
  c.clip()
  c.beginPath()
  c.rect(0, 0, 96, 108)
  for (let i = 3; i < 108; i += 6) {
    for (const [x, y] of [[0, i], [96, i], [i, 0], [i, 108]]) {
      c.moveTo(x + 1.8, y)
      c.arc(x, y, 1.8, 0, 2 * Math.PI)
    }
  }
  c.clip('evenodd')
  c.fillStyle = '#fff'
  c.fillRect(0, 0, 96, 108)
  c.fillStyle = fish ? '#e4f5f7' : '#f9f3da'
  c.fillRect(6, 6, 84, 96)
  if (image?.naturalWidth) {
    const ratio = image.naturalWidth / image.naturalHeight
    if (fish) c.drawImage(image, 8, 42 - 40 / ratio, 80, 80 / ratio)
    else {
      const crop = image.naturalHeight * 84 / 74
      c.drawImage(image, (image.naturalWidth - crop) / 2, 0, crop, image.naturalHeight, 6, 6, 84, 74)
    }
  }
  lettering(c, '海豹邮局', 12, 91, '700 12px ' + pen, blue)
  lettering(c, '80', 85, 92, '900 17px ' + type, blue, 'right')
  c.restore()
}

function postmark(c, place, date, x, y, scale) {
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  c.rotate(-.22)
  c.lineWidth = 1.4
  c.strokeStyle = red
  for (const r of [48, 52]) {
    c.beginPath()
    c.arc(0, 0, r, 0, 2 * Math.PI)
    c.stroke()
  }
  lettering(c, [...place].join(' '), 0, -25, 'bold 16px ' + pen, red, 'center')
  c.fillStyle = red
  for (const y of [-13, 12]) c.fillRect(-46, y, 92, 1.4)
  lettering(c, date.replaceAll('-', '.'), 0, 1, '900 15px ' + type, red, 'center')
  waves(c, -21, 24, 10.5, 2)
  waves(c, 56, -10, 17, 3)
  c.restore()
}

function setup(canvas, width, height, pixels) {
  canvas.width = pixels
  canvas.height = Math.round(height * pixels / width)
  const c = canvas.getContext('2d')
  c.scale(pixels / width, pixels / width)
  c.imageSmoothingQuality = 'high'
  c.textBaseline = 'middle'
  return c
}

// Draw on whole output pixels, including the quiet zone built into the code.
function printedArticle(c, qr, title, margin, center) {
  const grid = atob(qr)
  const side = grid.charCodeAt(0)
  const cell = Math.floor(276 / side)
  const x = Math.round(c.canvas.width - margin) - side * cell
  const y = Math.round(center - side * cell / 2)
  c.save()
  c.resetTransform()
  c.fillStyle = ink
  for (let i = 0; i < side * side; i++) {
    if (grid.charCodeAt(1 + (i >> 3)) & (1 << (i % 8))) {
      c.fillRect(x + i % side * cell, y + Math.floor(i / side) * cell, cell, cell)
    }
  }
  lettering(c, '随信附上  ·  扫码读原文', margin, center - 42, '600 32px ' + type, blue)
  lettering(c, title, margin, center + 37, 'bold 51px ' + pen, ink, 'left', x - margin - 30)
  c.restore()
}

export function printCard(canvas, cancellation, { card, landscape, stamp, fish, place, title, qr, compact }, pixels) {
  const w = compact ? 428 : 720
  const rim = compact ? 10 : 16
  const left = compact ? 20 : 37
  const right = compact ? 270 : 472
  const textWidth = right - left
  const font = (compact ? '18px ' : '23px ') + pen
  const measuring = canvas.getContext('2d')
  measuring.font = font
  const lines = wrap(measuring, card.note, textWidth)
  const artHeight = Math.round((w - 2 * rim) / 2.3)
  const top = rim + artHeight
  const step = compact ? 29 : 37
  const signature = top + (compact ? 71 : 94) + Math.max(2, lines.length) * step
  const end = signature + (compact ? 32 : 44)
  const strip = cancellation ? (compact ? 37 : 45) : 284 * w / pixels
  const h = end + (title ? strip : 0)
  const scale = compact ? .65 : 1
  const c = setup(canvas, w, h, pixels)
  c.fillStyle = paper
  c.fillRect(0, 0, w, h)
  if (landscape?.naturalWidth) c.drawImage(landscape, rim, rim, w - 2 * rim, artHeight)

  const salutation = top + (compact ? 27 : 41)
  lettering(c, '给 ' + card.to, left, salutation, 'bold ' + font, ink, 'left', textWidth)
  for (let n = 0; n < Math.max(2, lines.length); n++) {
    const y = salutation + step * (n + 1)
    c.fillStyle = '#dad7c9'
    c.fillRect(left, y + step * .42, textWidth, .8)
    lettering(c, lines[n] || '', left, y, font, ink, 'left', textWidth)
  }
  lettering(c, '—  ' + card.from, right, signature, font, ink, 'right', textWidth)
  const division = right + (compact ? 14 : 27)
  c.fillStyle = '#d8d1be'
  c.fillRect(division, top + 22 * scale, 1, end - top - 50 * scale)
  postage(c, stamp, fish, w - 116 * scale, top + 20 * scale, scale * .92)
  const mark = cancellation ? setup(cancellation, w, h, pixels) : c
  mark.save()
  if (!cancellation) mark.globalAlpha = .88
  postmark(mark, place, card.date, w - 163 * scale, top + 107 * scale, scale)
  mark.restore()
  lettering(c, 'SealParadise', (w + division) / 2, top + 181 * scale, '900 ' + 17 * scale + 'px ' + type, blue, 'center')
  if (title) {
    c.fillStyle = '#d8d1be'
    c.fillRect(left, end - 7, w - 2 * left, 1)
    if (!cancellation) printedArticle(c, qr, title, left * pixels / w, (end - 7 + strip / 2) * pixels / w)
  }
  c.translate(0, h - 7)
  c.transform(1, 0, -.68, 1, 0, 0)
  for (let i = 0; i < w + 7; i += 34) {
    c.fillStyle = i % 68 ? '#5088a8' : '#de6954'
    c.fillRect(i, 0, 17, 7)
  }
  return (h - end) / h
}

export async function saveCard(print) {
  const sheet = document.createElement('canvas')
  printCard(sheet, null, print, 1600)
  const blob = await new Promise(resolve => sheet.toBlob(resolve, 'image/png'))
  if (!blob) throw Error('无法生成图片')
  const link = document.createElement('a')
  link.download = '海豹邮局-' + print.place + '.png'
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
