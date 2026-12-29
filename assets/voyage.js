import { ends, hint, rotate, trace } from './channel.js'

const root = document.querySelector('.mail-voyage')
const find = selector => root.querySelector(selector)
const grid = find('.waterways')
const ship = find('.mailboat')
const boat = ship.querySelector('g')
const wheel = find('.ship-wheel')
let bearing = 0
const status = find('.chart-tools [role=status]')
const tip = find('#sailing-tip')
const welcome = tip.textContent
const helper = find('[data-help]')
const letter = find('[data-letter]')
const dialog = find('#landfall')
const secret = find('.last-secret')
const manual = find('.chart-url')
const result = find('.copy-status')
const tickets = root.querySelectorAll('a[href="/voyage/theatre/"]')
const maps = document.querySelectorAll('a[href="/walk/"]')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const directions = ['上', '右', '下', '左']
const ports = [...root.querySelectorAll('[data-port]')].map(item => ({
  item, id: item.dataset.port, button: item.querySelector('button'),
  name: item.querySelector('.port span').textContent,
  tiles: [...item.dataset.chart], letters: item.dataset.mail ? item.dataset.mail.split(' ').map(Number) : []
}))
let port, board, size, arrived, sailing, reading, trip

// Only keep unfinished turns on this page. Separate marks for delivered
// letters let two tabs land at different ports at the same time.
const prefix = 'seal.voyage.'
function log(delivery) {
  if (delivery) delivery.done = true
  try {
    if (delivery) localStorage.setItem(prefix + delivery.id, '1')
    else for (const p of ports) p.done = p.unsaved || localStorage.getItem(prefix + p.id) === '1'
  } catch {
    if (delivery) delivery.unsaved = true
    find('.log-note span').textContent = '邮戳只能留到关掉页面之前。'
  }
  for (const place of ports) {
    const { button, done, name } = place
    button.classList.toggle('delivered', !!done)
    button.setAttribute('aria-label', name + (done ? '，邮戳「' + button.dataset.stamp + '」，重读回信' : '，打开海图'))
  }
  const count = ports.filter(p => p.done).length
  const complete = count === ports.length
  find('.delivery-count').textContent = count + ' / ' + ports.length
  root.classList.toggle('together', count > 0)
  root.classList.toggle('homecoming', complete)
  secret.hidden = !complete
  find('[data-next]').hidden = complete
  find('.reply-actions a').hidden = !complete
}

function read(place) {
  stop()
  reading = place
  secret.open = false
  find('.postmark svg').replaceWith(place.button.querySelector('svg').cloneNode(true))
  // Borrow just the words. Cloning an external SVG <use> on every reading
  // can make the browser fetch the same icons again.
  const slip = place.item.querySelector('.mail-slip')
  const opened = find('.opened-letter')
  for (const selector of ['.reply', '.sender', 'a span']) {
    opened.querySelector(selector).replaceWith(slip.querySelector(selector).cloneNode(true))
  }
  opened.querySelector('a').setAttribute('href', slip.querySelector('a').getAttribute('href'))
  const heading = find('#letter-title')
  heading.textContent = place.name + '的回信'
  if (!dialog.open) dialog.showModal()
  heading.focus({ preventScroll: true })
  dialog.scrollTop = 0
}

function cell(tile, index) {
  const sides = ends[tile]
  const fixed = sides?.length !== 2
  const el = document.createElement(fixed ? 'div' : 'button')
  const icon = (name, part = '') => `<use href="#sea-${name}" class="${part}"/>`
  let drawing = ''
  if (sides) {
    const shape = tile === 'S' ? 'dock' : tile === 'L' ? 'end' : '│─'.includes(tile) ? 'straight' : 'bend'
    drawing = `<g class="channel-line">${icon(shape, 'banks')}${icon(shape, 'lane')}${icon(shape, 'wake')}</g>`
    if (tile === 'S') drawing += icon('pier', 'pier')
    if (tile === 'L') drawing += icon('beacon')
    if (port.letters.includes(index)) drawing += `<circle class="buoy" r="22"/>${icon('letter')}`
  } else drawing = tile === '.' ? icon(index % 5 ? 'foam' : 'glint', 'ripples') : icon(tile)
  el.innerHTML = `<svg viewBox="-50 -50 100 100" aria-hidden="true">${drawing}</svg>`
  if (fixed) {
    if (sides) {
      el.setAttribute('role', 'img')
      el.setAttribute('aria-label', position(index) + (tile === 'S' ? '，邮船向右出发' : '，从左边进入灯塔'))
    } else el.setAttribute('aria-hidden', 'true')
  } else {
    el.type = 'button'
    el.style.setProperty('--turn', sides[0] * 90 + 'deg')
    el.addEventListener('click', () => turn(index, rotate(board[index])))
  }
  return el
}

const position = i => '第' + (Math.floor(i / size) + 1) + '行第' + (i % size + 1) + '格'
const centre = i => [i % size * 100 + 50, Math.floor(i / size) * 100 + 50]
const at = ([x, y]) => 'translate(' + x + 'px,' + y + 'px)'

function turn(index, target) {
  if (arrived) return
  const el = grid.children[index]
  const degrees = parseInt(el.style.getPropertyValue('--turn'))
  const steps = rotate(board[index]) === target ? 1 : (ends[target][0] - ends[board[index]][0] + 4) % 4
  el.style.setProperty('--turn', degrees + steps * 90 + 'deg')
  bearing += steps * 30
  wheel.style.transform = 'rotate(' + bearing + 'deg)'
  board[index] = target
  update(true)
}

function update(turned = false) {
  const path = trace(board)
  const seen = port.letters.filter(i => path.includes(i)).length
  const reached = board[path.at(-1)] === 'L'
  arrived = reached && seen === port.letters.length
  grid.classList.toggle('departed', arrived)
  const guide = port === ports[0] && !arrived ? hint(board, port.letters)?.[0] : -1
  for (const [i, el] of [...grid.children].entries()) {
    const lit = path.includes(i)
    el.classList.toggle('connected', lit)
    if (el.tagName !== 'BUTTON') continue
    el.classList.toggle('guide', i === guide)
    const exits = ends[board[i]].map(n => directions[n]).join('和')
    const mail = port.letters.includes(i) ? '，有信' : ''
    el.setAttribute('aria-label', position(i) + '，通' + exits + mail + (lit ? '，已接上邮船' : '') + (i === guide ? '，试试转这里' : ''))
    el.setAttribute('aria-disabled', String(arrived))
    el.tabIndex = arrived ? -1 : 0
  }
  letter.hidden = !arrived
  // After reading, return to an active button instead of a locked tile
  // or the hint that vanishes as the boat sets sail.
  if (arrived && (document.activeElement === helper || grid.contains(document.activeElement))) {
    letter.focus({ preventScroll: true })
  }
  helper.hidden = arrived
  if (arrived) {
    if (turned) log(port)
    sail(path, turned)
  } else if (reached) status.textContent = '还有 ' + (port.letters.length - seen) + ' 封信没捎上'
  else status.textContent = port.letters.length ? '收信 ' + seen + '/' + port.letters.length : '连通航道'
}

function stop() {
  if (!sailing) return
  sailing.onfinish = null
  sailing.cancel()
  sailing = null
  status.textContent = '靠岸啦！'
}

// Round the bends through the same control points used on the tiles.
// Only the short crossing moves. Nothing runs while the reader thinks.
function sail(path, animate) {
  const finish = centre(path.at(-1))
  finish[0] -= 49
  boat.style.transform = at(finish)
  if (!animate) {
    status.textContent = '靠岸啦！'
    return
  }
  const active = document.activeElement
  const dock = () => {
    stop()
    if (document.hidden || document.querySelector('dialog[open]') || document.activeElement !== active) return
    if (active === document.body) letter.focus({ preventScroll: true })
    read(port)
  }
  if (motion.matches || !boat.animate) {
    status.textContent = '靠岸啦！'
    return dock()
  }
  const curve = ship.querySelector('path')
  let d = 'M' + centre(path[0])
  for (let i = 1; i < path.length - 1; i++) {
    const [x,y] = centre(path[i])
    const [u,v] = centre(path[i + 1])
    const [a,b] = centre(path[i - 1])
    d += `L${x + .26*(a-x)} ${y + .26*(b-y)}Q${x} ${y} ${x + .26*(u-x)} ${y + .26*(v-y)}`
  }
  curve.setAttribute('d', d + 'L' + finish)
  const length = curve.getTotalLength()
  const frames = Array.from({ length: path.length * 8 }, (_, n) => {
    const t = n / (path.length * 8 - 1)
    const { x, y } = curve.getPointAtLength(t * length)
    return { transform: at([x, y]) + ' rotate(' + 5 * Math.sin(t * Math.PI * 6) + 'deg)' }
  })
  status.textContent = '扬帆！'
  sailing = boat.animate(frames, { duration: Math.min(2600, path.length * 218), easing: 'ease-in-out' })
  sailing.onfinish = dock
}

function select(place, save = true) {
  stop()
  if (dialog.open) dialog.close()
  port = place
  board = port.tiles
  size = Math.sqrt(board.length)
  const address = '#chart=' + place.id + (trip ? '&' + trip : '')
  for (const link of tickets) link.hash = address
  if (save) {
    try { history.replaceState(history.state, '', address) } catch { /* Navigation still works. */ }
  }
  manual.hidden = true
  result.textContent = ''
  find('#port-name small').textContent = String(ports.indexOf(port)+1).padStart(2, '0')
  find('#port-name span').textContent = port.name
  tip.textContent = port.letters.length ? '轻点航道让它转向，沿途收齐信再去灯塔。' : welcome
  find('.voyage-line').textContent = port.item.querySelector('.outbound').textContent
  for (const p of ports) {
    if (p === place) p.button.setAttribute('aria-current', 'step')
    else p.button.removeAttribute('aria-current')
  }
  grid.style.setProperty('--side', size)
  grid.replaceChildren(...board.map(cell))
  ship.setAttribute('viewBox', `0 0 ${100*size} ${100*size}`)
  boat.style.transform = at(centre(board.indexOf('S')))
  update()
}

function go(place) {
  select(place)
  const focus = arrived ? letter : grid.querySelector('.guide') || grid.querySelector('button')
  focus.focus({ preventScroll: true })
  // When both fit, keep the heading and its return ticket above the chart.
  // Otherwise put the chart immediately below the site navigation.
  const chart = find('.sea-chart')
  if (chart.offsetTop + chart.offsetHeight + 5 <= innerHeight) window.scrollTo({ top: 0 })
  else chart.scrollIntoView({ block: 'start' })
}

for (const place of ports) {
  place.button.addEventListener('click', () => place.done ? read(place) : go(place))
  place.button.disabled = false
}
for (const button of root.querySelectorAll('[data-sail]')) button.addEventListener('click', () => {
  const i = ports.indexOf(port) + Number(button.dataset.sail)
  select(ports[(i + ports.length) % ports.length])
})
find('[data-again]').addEventListener('click', () => {
  reading.tiles = [...reading.item.dataset.chart]
  go(reading)
})
find('[data-next]').addEventListener('click', () => {
  const i = ports.indexOf(reading)
  const next = [...ports.slice(i+1), ...ports.slice(0,i)].find(p => !p.done)
  if (next) go(next)
})
find('[data-reset]').addEventListener('click', () => {
  port.tiles = [...port.item.dataset.chart]
  select(port)
})
helper.addEventListener('click', () => {
  const answer = hint(board, port.letters)
  if (answer) turn(...answer)
})
letter.addEventListener('click', () => read(port))
secret.addEventListener('toggle', () => {
  if (secret.open) dialog.scrollTop = dialog.scrollHeight
})
motion.addEventListener('change', () => { if (motion.matches) stop() })
document.addEventListener('keydown', e => { if (e.key === 'Escape') stop() })
document.addEventListener('visibilitychange', () => { if (document.hidden) stop() })
window.addEventListener('pagehide', stop)

grid.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -size, ArrowDown: size }[e.key]
  if (!step) return
  e.preventDefault()
  let i = [...grid.children].indexOf(e.target)
  const row = Math.floor(i / size)
  while (grid.children[i += step]) {
    if (Math.abs(step) === 1 && Math.floor(i / size) !== row) return
    if (grid.children[i].tagName === 'BUTTON') return grid.children[i].focus()
  }
})

find('[data-invite]').addEventListener('click', async () => {
  const selected = port
  const link = new URL('/voyage/#chart=' + selected.id, location.origin).href
  manual.hidden = true
  try {
    await navigator.clipboard.writeText(link)
    if (selected === port) result.textContent = '链接已复制。朋友会从这张海图的起点出发。'
  } catch {
    if (selected !== port) return
    manual.hidden = false
    manual.value = link
    manual.focus()
    manual.select()
    result.textContent = '请手动复制上面的海图链接。'
  }
})

function openChart() {
  // Firefox can drop :target at load if the reader followed #letters
  // while a chart link with a different fragment was still loading.
  root.classList.toggle('reading-mail', location.hash === '#letters')
  if (port && ['#top', '#main'].includes(location.hash)) return
  // Carry the three stops back to the map, but leave them off copied charts.
  const params = new URLSearchParams(location.hash.slice(1))
  const via = params.get('via')
  trip = /^[a-z]+\.[a-z]+\.[a-z]+$/.test(via) ? 'via=' + via : ''
  for (const link of maps) link.hash = trip
  // A shared chart takes precedence. Otherwise the stamps alone tell us
  // where to resume, without recording the reader's previous moves.
  const id = params.get('chart')
  const start = id ? ports.find(p => p.id === id) : ports.find(p => !p.done)
  select(start || ports[0], false)
}
window.addEventListener('hashchange', openChart)
window.addEventListener('pageshow', e => { if (e.persisted) log() })
window.addEventListener('storage', e => { if (!e.key || e.key.startsWith(prefix)) log() })
log()
openChart()
