// Printing is opt-in. Keep canvases and the download local to this browser.
export async function savePNG(canvas, name) {
  const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!png) throw Error('无法生成图片')
  saveFile(png, name + '.png')
}

export function saveFile(blob, filename) {
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}

// Only load public QR plates when printing. No handwritten message or
// personal bookmark goes into a request or a code.
const batches = new Map()
async function plate(file, key) {
  if (!batches.has(file)) batches.set(file, fetch(file).then(response => {
    if (!response.ok) throw Error('无法读取二维码')
    return response.json()
  }).catch(error => {
    batches.delete(file)
    throw error
  }))
  const code = (await batches.get(file))[key]
  if (!code) throw Error('找不到二维码')
  return (c, right, center, width) => printCode(c, code, right, center, width)
}
export const articleCode = path => plate('/assets/book-codes.json', new URL(path, location.origin).pathname)
export const trailCode = ids => plate('/assets/routes/' + ids[0] + '.json', ids.join('.'))

// Whole output pixels, including the quiet zone built into the code.
function printCode(c, qr, right, center, width = 276) {
  const grid = atob(qr)
  const side = grid.charCodeAt(0)
  const cell = Math.floor(width / side)
  const x = Math.round(right ?? (c.canvas.width + side * cell) / 2) - side * cell
  const y = Math.round(center - side * cell / 2)
  if (cell < 1 || grid.length !== 1 + Math.ceil(side * side / 8)) throw Error('二维码尺寸无效')
  c.save()
  c.resetTransform()
  c.fillStyle = '#223f55'
  for (let i = 0; i < side * side; i++) {
    if (grid.charCodeAt(1 + (i >> 3)) & (1 << (i % 8))) {
      c.fillRect(x + i % side * cell, y + Math.floor(i / side) * cell, cell, cell)
    }
  }
  c.restore()
  return x
}
