import { finger, fog, rub } from './mist.js'

const one = selector => document.querySelector(selector)
const notes = [...document.querySelectorAll('.station-note')]
const stops = [...document.querySelectorAll('.punch-row button')]
const night = stops.length
const glass = one('.rail-glass')
const car = one('.carriage')
const pane = glass.querySelector('canvas')
const ctx = pane.getContext('2d')
if (!ctx) throw Error('车窗不可用，改为静态游览')
const wipe = one('[data-wipe]')
const sketch = one('[data-sketch]')
const again = one('[data-fog]')
const tip = one('.window-bar span')
const result = one('.rail-result')
const forward = one('[data-forward]')
const prefix = 'seal.train.'
const unsaved = new Set()
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let saved = new Set()
let index = 0, clear = false, request = 0

// Just the stars the reader earned, never their drawings or reading history.
function restore() {
  try {
    const stars = new Set(unsaved)
    for (const { dataset: { stop } } of stops) {
      if (localStorage.getItem(prefix + stop) === '1') stars.add(stop)
    }
    saved = stars
  } catch { /* Keep the stars in this tab if storage is unavailable. */ }
}

function ticket() {
  stops.forEach((stop, i) => {
    const punched = saved.has(stop.dataset.stop)
    stop.classList.toggle('punched', punched)
    stop.setAttribute('aria-label', notes[i].dataset.no + ' ' + stop.title + (punched ? '，已收星' : '，待擦窗'))
    if (i === index) stop.setAttribute('aria-current', 'step')
    else stop.removeAttribute('aria-current')
  })
  const full = saved.size === night
  const status = one('.rail-count span')
  if (index === night) status.textContent = '下一班车从金星坡出发。'
  else if (full) status.textContent = index === night - 1 ? '星星集齐，夜班车到站了。' : '六颗星都亮了'
  else status.textContent = saved.size ? '已收 ' + saved.size + ' / ' + night + ' 颗星，集齐可乘夜班车。'
    : '擦亮六扇窗，等一班特别的车。'
  one('[data-night]').hidden = !full || index >= night - 1
  forward.querySelector('span').textContent = index < night - 1 ? '下一站'
    : index === night - 1 && full ? '去星海站' : '回到首站'
}

function windowState(clean) {
  clear = clean
  glass.classList.toggle('clear', clean)
  wipe.hidden = clean
  sketch.hidden = again.hidden = !clean
  if (clean) tip.textContent = index === night ? '晚安，旅客。' : '星星已夹进车票'
  else tip.textContent = index === night || saved.has(notes[index].dataset.station) ? '再擦一擦，看窗外' : '擦擦车窗，收颗星'
  if (!clean) fog(ctx, true)
}

function collect() {
  if (clear) return
  const focus = document.activeElement === wipe
  const id = notes[index].dataset.station
  if (index !== night && !saved.has(id)) {
    saved.add(id)
    try { localStorage.setItem(prefix + id, '1') } catch {
      unsaved.add(id)
      result.textContent = '浏览器没有保存星星，本次旅程仍可继续。'
    }
    stops[index].classList.add('stamping')
    glass.classList.add('collected')
    ticket()
  }
  windowState(true)
  if (glass.classList.contains('collected') && saved.size === night) tip.textContent = '夜班车到站啦！'
  if (focus) sketch.focus({ preventScroll: true })
}

const touched = new Set()
let last
function swipe(point) {
  if (clear) return
  rub(ctx, last || point, point, 126)
  // Resample fast swipes so a single sweep works even on a busy phone.
  const [x, y] = last || point
  const dx = point[0] - x, dy = point[1] - y
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 40))
  for (let n = 1; n <= steps; n++) {
    touched.add(Math.floor((x + dx * n / steps) / 85) + 10 * Math.floor((y + dy * n / steps) / 85))
  }
  last = point
  if (touched.size >= 5) collect()
  else tip.textContent = '再擦一点点…'
}

function steam() {
  touched.clear()
  last = null
  glass.classList.remove('collected')
  const focus = document.activeElement === again
  windowState(false)
  if (focus) wipe.focus({ preventScroll: true })
}
finger(pane, point => { last = null; swipe(point) }, swipe, () => { last = null })
wipe.addEventListener('click', collect)
again.addEventListener('click', steam)

let pending, lastWrite = -Infinity
function storeStation() {
  // Coalesce held keys and rapid taps: WebKit limits history writes.
  clearTimeout(pending)
  const hash = '#stop=' + notes[index].dataset.station
  if (location.hash === hash) return
  const delay = 350 - (performance.now() - lastWrite)
  if (delay > 0) {
    pending = setTimeout(storeStation, delay)
    return
  }
  try { history.replaceState(history.state, '', hash) } catch { /* A sandboxed page can still switch stations. */ }
  lastWrite = performance.now()
}

function visit(i, navigate = true) {
  const previous = index
  if (navigate) request++
  index = i
  glass.classList.remove('collected')
  result.textContent = ''
  const { station, name, no, alt } = notes[i].dataset
  notes.forEach((note, k) => note.toggleAttribute('data-current', k === i))
  one('.car-header b').textContent = no
  one('.car-header span').textContent = name
  glass.querySelector('svg').setAttribute('aria-label', alt)
  glass.querySelector('use').setAttribute('href', '#rail-view-' + station)
  if (i === night || saved.has(station)) windowState(true)
  else steam()
  ticket()
  if (navigate) {
    storeStation()
    if (i !== previous && !reduced.matches) {
      const offset = i > previous ? '7%' : '-7%'
      glass.querySelector('svg').animate([
        { transform: 'translateX(' + offset + ') scale(1.15)', opacity: .48 },
        { transform: 'none', opacity: 1 }
      ], { duration: 470, easing: 'ease-out' })
    }
    if (!car.contains(document.activeElement)) {
      if (car.getBoundingClientRect().top < one('.site-header').offsetHeight) car.scrollIntoView({ block: 'start' })
      // From the ticket, the next Tab reaches the window instead of the footer.
      one('[data-next]').focus({ preventScroll: true })
    }
  }
}

function change(step) {
  const count = saved.size === night ? notes.length : stops.length
  visit(index === night && step > 0 ? 0 : (index + step + count) % count)
}

for (const [i, stop] of stops.entries()) stop.addEventListener('click', () => visit(i))
one('[data-prev]').addEventListener('click', () => change(-1))
one('[data-next]').addEventListener('click', () => change(1))
forward.addEventListener('click', () => change(1))
one('[data-night]').addEventListener('click', () => visit(night))

async function save(button, message, drawing) {
  const note = notes[index]
  // Editing or moving on replaces this node. A late download must not
  // overwrite a newer hint, especially the manual copy instructions.
  const progress = document.createTextNode('小白正在检票…')
  message.replaceChildren(progress)
  button.disabled = true
  try {
    const { print } = await import('./train-print.js')
    await print(note, drawing)
    progress.data = '车票已生成，扫票根上的码就能读原文。'
  } catch {
    progress.data = '车票没印好，请再试一次。'
  } finally { button.disabled = false }
}
one('.rail-actions [data-save]').addEventListener('click', event => save(event.currentTarget, result))

const dialog = one('#mist')
let book, received
async function draw(code) {
  const note = notes[index]
  const turn = ++request
  sketch.setAttribute('aria-busy', 'true')
  try {
    const { sketchbook } = await import('./train-sketch.js')
    if (turn !== request || note !== notes[index]) return
    book ??= sketchbook(dialog, save)
    received = code && location.hash
    book.open(note.dataset, code)
  } catch {
    if (turn === request) tip.textContent = '请刷新后再试。'
  } finally { sketch.removeAttribute('aria-busy') }
}
sketch.addEventListener('click', () => draw())
dialog.addEventListener('close', () => {
  // A previous dialog's close event can arrive after another link is opened.
  if (!dialog.open && received === location.hash) storeStation()
})

function arrive() {
  clearTimeout(pending)
  request++
  const match = /^#(stop|mist)=([a-z]+)(?:\.([\w-]+))?$/.exec(location.hash)
  const i = notes.findIndex(n => n.dataset.station === match?.[2])
  visit(i < 0 ? 0 : i, false)
  if (match?.[1] === 'mist' && match[3] && i >= 0) draw(match[3])
  else dialog.close()
}

function syncStars() {
  const id = notes[index].dataset.station
  const punched = saved.has(id)
  restore()
  if (saved.has(id) !== punched) visit(index, false)
  else ticket()
}

restore()
arrive()
window.addEventListener('hashchange', arrive)
window.addEventListener('pageshow', event => { if (event.persisted) syncStars() })
window.addEventListener('storage', event => { if (!event.key || event.key.startsWith(prefix)) syncStars() })
