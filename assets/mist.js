// The same pane coordinates work for mouse, touch, link playback and print.
export const width = 800, height = 480

export function fog(ctx, peek = false) {
  ctx.clearRect(0, 0, width, height)
  const wash = ctx.createLinearGradient(0, 0, 0, height)
  wash.addColorStop(0, '#def5ffdb')
  wash.addColorStop(.52, '#ebffffba')
  wash.addColorStop(1, '#b2dcead9')
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, width, height)
  // A handful of stationary drops. The pattern stays put when undoing a stroke.
  for (let i = 0; i < 76; i++) {
    const x = (i * 173 + i * i * 47) % width, y = (i * i * 73 + 53 * i) % height
    const r = 1.2 + i % 5 * .8
    ctx.beginPath()
    ctx.ellipse(x, y, r, r * 1.35, 0, 0, 2 * Math.PI)
    ctx.fillStyle = '#5396b82e'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x, y, r, .1, Math.PI)
    ctx.strokeStyle = '#ffffffaa'
    ctx.lineWidth = 1.25
    ctx.stroke()
  }
  if (peek) {
    // The pup has already cleared a little patch from the other side.
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    const hole = ctx.createRadialGradient(602, 286, 126, 602, 286, 327)
    hole.addColorStop(0, '#fff')
    hole.addColorStop(.43, '#ffffffee')
    hole.addColorStop(1, '#ffffff4d')
    ctx.fillStyle = hole
    ctx.fillRect(0, 0, width, height)
    ctx.restore()
  }
}

export function rub(ctx, from, to, size) {
  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  ctx.lineCap = 'round'
  ctx.lineWidth = size
  ctx.beginPath()
  ctx.moveTo(...from)
  ctx.lineTo(...to)
  ctx.strokeStyle = '#fff'
  ctx.stroke()
  ctx.restore()
}

export function finger(canvas, start, move, end) {
  let drawing
  function point(event) {
    const rect = canvas.getBoundingClientRect()
    return [
      Math.round(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) * width),
      Math.round(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)) * height)
    ]
  }
  canvas.addEventListener('pointerdown', event => {
    if (drawing != null || !event.isPrimary || event.button !== 0) return
    drawing = event.pointerId
    canvas.setPointerCapture(drawing)
    start(point(event))
  })
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId === drawing) move(point(event))
  })
  function stop(event) {
    if (event.pointerId !== drawing) return
    drawing = null
    end()
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, stop)
}
