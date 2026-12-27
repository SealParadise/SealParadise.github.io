// Both the individual letters and the completed plate use the same stationery.
export async function saveCard(items, verse, signature) {
  await Promise.all([document.fonts.ready, ...items.map(f => f.image.decode())])
  const collection = items.length > 1
  const { image, name, number, note } = items[0]
  const date = items.map(f => f.date).sort().at(-1)
  const card = document.createElement('canvas')
  const scale = collection ? 1.5 : 1
  card.width = 1200 * scale
  card.height = 1500 * scale
  const c = card.getContext('2d')
  c.scale(scale, scale)
  const ink = '#183f54', red = '#bc5140', blue = '#377892'
  const song = '"Songti SC", "SimSun", serif'
  const sans = 'Nunito, "PingFang SC", sans-serif'
  function text(s, x, y, font, color = ink, width = 980) {
    c.fillStyle = color
    c.font = font
    c.fillText(s, x, y, width)
  }
  function line(x, y, end, color, width = 2) {
    c.fillStyle = color
    c.fillRect(x, y, end - x, width)
  }
  c.fillStyle = '#fffbf1'
  c.fillRect(0, 0, 1200, 1500)
  c.strokeStyle = '#ded5bd'
  c.lineWidth = 2
  c.strokeRect(38, 38, 1124, 1424)
  for (let i = 0; i < 30; i++) {
    for (const y of [0, 1482]) line(40 * i, y, 40 * i + 40, [red, '#fffbf1', blue, '#fffbf1'][i % 4], 18)
  }
  c.textAlign = 'center'
  if (collection) {
    text('虎 溪 九 鱼 图', 342, 184, '900 68px ' + song)
    text(verse, 354, 260, '600 31px ' + song, blue, 560)
  } else {
    text('虎 溪 鱼 笺', 235, 160, '900 46px ' + song)
    text('Nº  ' + number, 180, 214, '800 32px ' + sans, blue)
  }
  c.save()
  c.translate(960, 218)
  c.rotate(.21)
  c.strokeStyle = red
  for (const r of [115, 124]) {
    c.beginPath()
    c.arc(0, 0, r, 0, Math.PI * 2)
    c.stroke()
  }
  text('虎 溪 谷', 0, -46, '700 30px ' + song, red)
  line(-104, -31, 104, red)
  text(date, 0, 13, '800 32px ' + sans, red)
  line(-104, 30, 104, red)
  for (const y of [53, 67]) {
    c.beginPath()
    c.moveTo(-50, y)
    for (let x = -50; x < 50; x += 25) c.quadraticCurveTo(x + 12, y + (x % 50 ? -12 : 12), x + 25, y)
    c.stroke()
  }
  c.restore()
  function drawFish(img, x, y, width) {
    const height = width * img.naturalHeight / img.naturalWidth
    c.drawImage(img, x - width / 2, y - height / 2, width, height)
  }
  if (collection) {
    items.forEach((f, i) => {
      const x = 252 + (i % 3) * 348
      const y = 458 + Math.floor(i / 3) * 324
      drawFish(f.image, x, y, 310)
      text(f.name, x, y + 157, '800 36px ' + song)
    })
  } else {
    drawFish(image, 600, 610, 850)
    text(name, 600, 1050, '900 86px ' + song)
    note.split('\n').forEach((s, i) => text(s, 600, 1180 + i * 70, '500 43px ' + song))
  }
  line(120, 1320, 1080, '#ded5bd')
  text(signature, 600, 1402, '900 43px ' + sans, blue)
  const png = await new Promise(resolve => card.toBlob(resolve, 'image/png'))
  if (!png) throw Error('无法生成鱼笺')
  const link = document.createElement('a')
  link.download = collection ? '虎溪九鱼图.png' : '虎溪鱼笺-' + number + '-' + name + '.png'
  link.href = URL.createObjectURL(png)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
