// The static scenery stays in CSS. All moving parts are drawn on a clear,
// resolution-independent layer, in CSS pixels relative to the painted dock.
const { PI, sin, cos } = Math
const clamp = (n, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n))
const mix = (a, b, t) => a + (b - a) * t

function stroke(c, color, width) {
  c.strokeStyle = color
  c.lineWidth = width
  c.stroke()
}

function rod(c, x, y, length, angle, bend) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(-length, length)
  c.beginPath()
  c.moveTo(0, .018)
  c.quadraticCurveTo(.58, -bend + .006, 1, .003)
  c.quadraticCurveTo(.58, -bend - .006, 0, -.018)
  c.closePath()
  c.fillStyle = '#d89946'
  c.fill()
  stroke(c, '#633d26', .005)
  c.beginPath()
  c.moveTo(0, -.009)
  c.quadraticCurveTo(.58, -bend - .006, 1, 0)
  stroke(c, '#ffdf91', .004)
  for (const f of [.1, .34, .59, .82, .99]) {
    const pos = f * (1.16 - .16 * f)
    const top = -2 * f * (1 - f) * bend
    const r = .022 - f * .016
    c.beginPath()
    c.moveTo(pos, top - r)
    c.lineTo(pos, top + r)
    stroke(c, '#713525', f === .1 ? .028 : .012)
  }
  c.restore()
  return [x - length * cos(angle), y - length * sin(angle)]
}

function ripple(c, x, y, size, life) {
  c.beginPath()
  c.ellipse(x, y, size * life, size * life * .25, 0, 0, 2 * PI)
  stroke(c, 'rgba(248,255,255,' + (.95 * (1 - life)) + ')', 1.8)
}

function splash(c, x, y, size, p) {
  if (p > 1) return
  ripple(c, x, y, size * 1.6, p)
  c.fillStyle = '#efffff'
  for (let i = 0; i < 11; i++) {
    const dx = Math.cos(i * 2.4) * size * p
    const dy = (2 + Math.sin(i * 3.6)) * size * p * (1 - p)
    c.beginPath()
    c.arc(x + dx, y - dy, 2.5 * (1 - p), 0, PI * 2)
    c.fill()
  }
}

function shadow(c, x, y, size, t, dark, fromRight) {
  c.save()
  c.translate(x, y)
  c.scale(fromRight ? -size : size, size * .85)
  c.rotate(sin(t * 3) * .12 - .1)
  c.fillStyle = dark ? '#00112a87' : '#04526859'
  c.beginPath()
  c.moveTo(0, 0)
  const tail = sin(t * 7) * .11
  c.quadraticCurveTo(-.19, -.24, -.79, tail - .02)
  c.lineTo(-1, tail - .16)
  c.lineTo(-.94, tail)
  c.lineTo(-1, tail + .16)
  c.lineTo(-.79, tail + .02)
  c.quadraticCurveTo(-.19, .24, 0, 0)
  c.fill()
  c.restore()
}

// The fish breaks the surface, follows a short arc and splashes back in.
// Clip at the waterline so the fins emerge and disappear in order.
function leap(c, image, x, y, w, h, p) {
  if (!image.naturalWidth) return
  const size = clamp(w * .11, 57, 124)
  const height = size * image.naturalHeight / image.naturalWidth
  const distance = w * .16
  const direction = x < w * .3 ? 1 : -1
  const peak = h * .22
  const q = clamp(p / .84)
  const cx = x + distance * direction * q
  const cy = y + height * .6 - 4 * peak * q * (1 - q)
  c.save()
  c.beginPath()
  c.rect(0, 0, w, y)
  c.clip()
  c.translate(cx, cy)
  c.scale(-direction, 1)
  c.rotate(.74 * Math.atan2(4 * peak * (1 - 2 * q), distance))
  c.drawImage(image, -size / 2, -height / 2, size, height)
  c.restore()
  if (p > .7) splash(c, x + direction * distance * .94, y, size * .46, (p - .7) / .3)
}

function float(c, x, y, r, angle) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(r, r)
  c.beginPath()
  c.moveTo(0, -1.9)
  c.lineTo(0, 1.3)
  stroke(c, '#803621', .25)
  c.beginPath()
  c.arc(0, 0, 1, 0, 2 * PI)
  c.fillStyle = '#fffbe9'
  c.fill()
  stroke(c, '#64382c', .1)
  c.beginPath()
  c.arc(0, 0, 1, PI, 2 * PI)
  c.fillStyle = '#ef4728'
  c.fill()
  c.beginPath()
  c.arc(-.4, -.54, .18, 0, 2 * PI)
  c.fillStyle = '#fff6dc'
  c.fill()
  c.restore()
}

export function paintLake(canvas, game, calm) {
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (!w || !h) return
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const width = Math.round(w * ratio), height = Math.round(h * ratio)
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  const c = canvas.getContext('2d')
  if (!c) return
  c.setTransform(width / w, 0, 0, height / h, 0, 0)
  c.clearRect(0, 0, w, h)
  c.lineCap = 'round'
  c.lineJoin = 'round'
  const square = w < 1.5 * h
  const dark = document.documentElement.dataset.theme === 'dark'
  const { state, elapsed, duration } = game
  const t = calm ? 0 : game.time / 1000
  const phase = duration ? clamp(elapsed / duration) : 0
  const r = clamp(w * .01, 7, 10)
  const x = clamp(game.x, .09, square ? .45 : .54) * w
  const y = clamp(game.y, square ? .61 : .55, game.x < .35 ? .78 : .9) * h
  const bite = state === 'bite'
  const waiting = state === 'wait'
  const p = state === 'cast' ? phase : state === 'reel' ? 1 - phase : waiting || bite ? 1 : 0
  const flight = calm ? 0 : sin(p * PI)
  const pull = state === 'reel' ? .64 : .48
  const angle = mix(.44, .22, p) + flight * pull + (bite ? -.13 : 0) + .012 * sin(2 * t)
  // Anchor the handle to the inner edge of the seal's front flipper.
  const [tx, ty] = rod(c, w * (square ? .584 : .646), h * .656,
    w * (square ? .34 : .26), angle, bite ? .21 : .095)
  const fx = mix(tx + sin(t * 2) * 3, x, p)
  const fy = mix(ty + .16 * h, y, p) - h * .14 * flight
    + (bite ? r * .74 + sin(21 * t) * 2 : sin(t * 3) * 2)
  c.beginPath()
  c.moveTo(tx, ty)
  c.quadraticCurveTo((tx + fx) / 2, (ty + fy) / 2 + (bite ? 0 : w * .025), fx, fy - r)
  stroke(c, dark ? '#cee7f5b0' : '#263940bf', 1.2)

  if (waiting || bite) {
    const fromRight = x < .23 * w
    const gap = waiting ? (1 - phase) ** 1.45 * w * (fromRight ? -.22 : .22) : 0
    shadow(c, fx - gap, y + r, r * 6, t, dark, fromRight)
    for (const shift of [0, .5]) ripple(c, fx, y + r * .44, r * 6, (t * .67 + shift) % 1)
  }
  if (!bite) float(c, fx, fy, r, sin(3 * t) * .12 - flight)
  if (bite) {
    c.save()
    c.font = '1000 38px Nunito, sans-serif'
    c.textAlign = 'center'
    c.lineWidth = 5
    c.strokeStyle = 'white'
    c.fillStyle = '#d84224'
    const top = y - r * 2 - 5 * sin(10 * t)
    c.strokeText('!', fx, top)
    c.fillText('!', fx, top)
    c.restore()
  }
  if (!calm && state === 'reel') leap(c, game.catch.image, x, y, w, h, phase)
  if (!calm && (waiting || bite || state === 'reel')) splash(c, x, y, r * 6, elapsed / 550)
}
