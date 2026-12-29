const root = document.querySelector('.paper-port')
const find = selector => root.querySelector(selector)
const stage = find('.puppet-show')
const art = find('.paper-stage')
const strip = find('.moving-strip')
const slider = find('.tab-controls input')
const line = find('.toy-letter')
const tip = find('.pull-tip')
const start = Number(stage.dataset.start)
const travel = Number(stage.dataset.travel)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let drag, frame, destination, message

if (location.hash.startsWith('#chart=')) {
  find('.toy-heading a').hash = location.hash
  const via = new URLSearchParams(location.hash.slice(1)).get('via')
  if (via) document.querySelector('.site-footer a[href="/walk/"]').hash = 'via=' + via
}

function move(value) {
  slider.value = String(value)
  const progress = slider.valueAsNumber
  strip.setAttribute('x', start + travel * progress / 100)
  const state = progress === 0 ? 'start' : progress === 100 ? 'end' : 'moving'
  if (message === state) return
  message = state
  line.classList.toggle('docked', state === 'end')
  if (state !== 'end') tip.textContent = state === 'start' ? '往右拉纸条，船上还有最后一封信。' : '斑斑在招手，快到啦。'
}

function stop() {
  cancelAnimationFrame(frame)
  frame = null
}

function cross(end) {
  stop()
  destination = end
  const from = slider.valueAsNumber
  if (from === end || motion.matches) return move(end)
  const now = performance.now()
  const duration = Math.max(300, 22 * Math.abs(end - from))
  function play(time) {
    const t = Math.max(0, Math.min(1, (time - now) / duration))
    move(from + (end - from) * t * t * (3 - 2*t))
    if (t < 1) frame = requestAnimationFrame(play)
    else frame = null
  }
  frame = requestAnimationFrame(play)
}

for (const button of root.querySelectorAll('[data-shore]')) {
  button.addEventListener('click', () => cross(Number(button.dataset.shore)))
}
slider.addEventListener('input', () => {
  stop()
  move(slider.valueAsNumber)
})
motion.addEventListener('change', () => {
  if (motion.matches && frame) cross(destination)
})
document.addEventListener('keydown', e => { if (e.key === 'Escape') stop() })
window.addEventListener('pagehide', stop)

// Drag by the same distance as the paper strip moves. A vertical swipe
// still scrolls the page, and the native slider works with a keyboard.
function cancelDrag() {
  // The browser may deliver a few moves before taking over a scroll or pinch.
  if (drag) move(drag.value)
  drag = null
}
art.addEventListener('pointerdown', e => {
  if (!e.isPrimary) return cancelDrag()
  if (e.button !== 0) return
  stop()
  const bounds = art.getBoundingClientRect()
  const scale = art.viewBox.baseVal.width / bounds.width
  const x = (e.clientX - bounds.left) * scale + art.viewBox.baseVal.x
  const end = x < 0 ? 0 : x > Number(stage.dataset.width) ? 100 : null
  drag = { id: e.pointerId, x: e.clientX, value: slider.valueAsNumber, step: 100 * scale / travel,
    tap: e.target === strip ? end : null }
  art.setPointerCapture(e.pointerId)
})
art.addEventListener('pointermove', e => {
  if (drag?.id !== e.pointerId) return
  const distance = e.clientX - drag.x
  if (Math.abs(distance) > 3) drag.tap = null
  if (drag.tap === null) move(drag.value + distance * drag.step)
})
art.addEventListener('pointerup', e => {
  if (drag?.id === e.pointerId && drag.tap !== null) cross(drag.tap)
})
art.addEventListener('pointercancel', cancelDrag)
art.addEventListener('lostpointercapture', () => { drag = null })
window.addEventListener('pageshow', () => move(slider.valueAsNumber))

find('[data-print]').addEventListener('click', () => window.print())
const save = find('[data-save]')
save.addEventListener('click', async () => {
  if (save.disabled) return
  save.disabled = true
  const status = find('.workshop-note')
  status.textContent = '正在铺平图纸…'
  try {
    const { savePNG } = await import('./paper.js')
    const sheet = find('.cut-sheet').cloneNode(true)
    sheet.prepend(find('.puppets defs').cloneNode(true))
    const canvas = document.createElement('canvas')
    canvas.width = sheet.viewBox.baseVal.width * 1.2
    canvas.height = sheet.viewBox.baseVal.height * 1.2
    sheet.setAttribute('width', canvas.width)
    sheet.setAttribute('height', canvas.height)
    const image = new Image()
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(sheet))
    await image.decode()
    canvas.getContext('2d').drawImage(image, 0, 0)
    await savePNG(canvas, '海风号纸剧场')
    status.textContent = '图纸已备好，请在下载里找找看。'
  } catch {
    status.textContent = '暂时没能保存。试试用浏览器打印成 PDF。'
  } finally { save.disabled = false }
})

move(slider.valueAsNumber)
root.classList.add('ready')
