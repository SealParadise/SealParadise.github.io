const find = selector => document.querySelector('.stargazer ' + selector)
const charts = [...document.querySelectorAll('[data-chart]')]
const spots = charts.map(chart => [...chart.querySelectorAll('.star-spots circle')].map(c => ({
  x: Number(c.getAttribute('cx')), y: Number(c.getAttribute('cy'))
})))
const marks = charts.map(() => new Set())
const album = new Set()
const stage = find('.sky-stage')
const field = find('.star-field')
const prize = find('.sky-prize')
const diary = find('.sky-diary')
const title = find('#sky-title')
const message = find('.sky-status')
const greeting = message.textContent
const next = prize.querySelector('button')
const print = find('[data-print-sky]')
const dawn = find('#dawn')
const prefix = 'seal.sky.'
let index = 0
let buttons, links, stroke
let storage = true

function pending() {
  for (let step = 1; step <= charts.length; step++) {
    const n = (index + step) % charts.length
    if (!album.has(n)) return n
  }
  return -1
}

function catalogue() {
  for (const [n, chart] of charts.entries()) {
    const collected = album.has(n)
    const name = collected ? chart.querySelector('h3').textContent : chart.dataset.clue
    const plate = chart.querySelector('a')
    const number = String(n + 1).padStart(2, '0')
    plate.setAttribute('aria-label', '星图 ' + number + '，' + name + (collected ? '，已点亮' : ''))
    plate.querySelector('span').textContent = collected ? name : number
    chart.classList.toggle('solved', collected)
  }
  print.disabled = !album.size
  find('[data-collected]').textContent = album.size + ' / ' + charts.length
  const full = pending() < 0
  next.firstChild.nodeValue = full ? '一起等日出 ' : '下一幅 '
  message.textContent = !storage ? '浏览器暂不能保存进度，离开前可以下载星图。'
    : full ? '八枚星光票都收好啦。碰一碰月亮，小海豹还在等你。' : greeting
}

function collect() {
  if (album.has(index)) return
  album.add(index)
  try { localStorage.setItem(prefix + charts[index].dataset.chart, '1') } catch { storage = false }
  catalogue()
}

function describe(done) {
  const chart = charts[index]
  title.textContent = done ? chart.querySelector('h3').textContent : chart.dataset.clue
  diary.querySelector('.sky-line p').textContent = done ? chart.querySelector('.star-story p').textContent : chart.dataset.hint
  prize.hidden = !done
  find('#star-tip').hidden = find('[data-autostar]').hidden = done
  find('[data-replay]').hidden = !done
  diary.classList.toggle('reveal', done)
  stage.classList.toggle('solved', done)
  prize.querySelector('a').href = '/postcards/?sky=' + chart.dataset.chart
}

function progress() {
  const rest = spots[index].length - marks[index].size
  find('[data-rest]').textContent = rest ? '还有 ' + rest + ' 颗星' : '星光票已收好'
  for (const { path, a, b } of links) {
    path.classList.toggle('lit', marks[index].has(a) && marks[index].has(b))
  }
  if (!rest) {
    collect()
    describe(true)
  }
}

function light(i, keyboard = false) {
  if (marks[index].has(i)) return
  marks[index].add(i)
  const button = buttons[i]
  button.classList.add('lit')
  button.setAttribute('aria-label', '第 ' + (i + 1) + ' 颗星，已点亮')
  button.setAttribute('aria-disabled', 'true')
  button.tabIndex = -1
  progress()
  if (keyboard) {
    const target = buttons.find((_, n) => !marks[index].has(n)) || title
    target.focus({ preventScroll: true })
  }
}

function openChart(n, remember = true) {
  stroke = null
  index = (n + charts.length) % charts.length
  const chart = charts[index]
  if (remember) {
    const url = new URL(location.href)
    url.searchParams.set('sky', chart.dataset.chart)
    url.hash = ''
    history.replaceState(null, '', url)
  }
  for (const entry of charts) {
    const link = entry.querySelector('a')
    if (entry === chart) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  find('.sky-selector b').textContent = String(index + 1).padStart(2, '0')
  const drawing = chart.querySelector('svg').cloneNode(true)
  field.replaceChildren(drawing)
  links = [...drawing.querySelectorAll('[data-join]')].map(path => {
    const [a, b] = path.dataset.join.split(' ').map(Number)
    return { path, a, b }
  })
  describe(false)
  const lit = marks[index]
  buttons = spots[index].map(({ x, y }, i) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'star-point'
    button.style.left = x / 4 + '%'
    button.style.top = y / 4 + '%'
    button.setAttribute('aria-label', '点亮第 ' + (i + 1) + ' 颗星')
    button.addEventListener('click', event => light(i, !event.detail))
    field.append(button)
    return button
  })
  const saved = [...lit]
  lit.clear()
  for (const i of saved) light(i)
  if (!saved.length) progress()
}

function afterSwitch(event) {
  if (!event.detail) title.focus({ preventScroll: true })
  if (stage.getBoundingClientRect().top < document.querySelector('.site-header').offsetHeight) {
    stage.scrollIntoView({ block: 'start' })
  }
}
for (const control of document.querySelectorAll('[data-change]')) {
  control.addEventListener('click', e => {
    openChart(index + Number(control.dataset.change))
    afterSwitch(e)
  })
}
for (const [n, chart] of charts.entries()) {
  chart.querySelector('a').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
    event.preventDefault()
    openChart(n)
    afterSwitch(event)
  })
}
next.addEventListener('click', event => {
  const n = pending()
  if (n < 0) return sunrise()
  openChart(n)
  afterSwitch(event)
})
find('[data-replay]').addEventListener('click', event => {
  marks[index].clear()
  openChart(index)
  if (!event.detail) buttons[0].focus()
})
find('[data-autostar]').addEventListener('click', event => {
  buttons.forEach((_, i) => light(i))
  if (!event.detail) title.focus()
})

// Only a gesture starting on a star owns the pointer. The rest of the sky
// scrolls as usual. Check the entire segment so a quick swipe won't skip stars.
field.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return
  const i = buttons.indexOf(event.target)
  if (i < 0) return
  const { left, top, width } = field.getBoundingClientRect()
  const scale = 400 / width
  stroke = { left, top, scale, id: event.pointerId, x: (event.clientX - left) * scale, y: (event.clientY - top) * scale }
  field.setPointerCapture(event.pointerId)
  light(i)
})
field.addEventListener('pointermove', event => {
  if (event.pointerId !== stroke?.id) return
  const { left, top, scale, x, y } = stroke
  const dx = (event.clientX - left) * scale - x, dy = (event.clientY - top) * scale - y
  const radius = Math.max(25, 21 * scale)
  for (const [i, target] of spots[index].entries()) {
    if (marks[index].has(i)) continue
    const vx = target.x - x, vy = target.y - y
    const t = Math.max(0, Math.min(1, (vx * dx + vy * dy) / (dx * dx + dy * dy || 1)))
    if (Math.hypot(vx - t * dx, vy - t * dy) <= radius) light(i)
  }
  stroke.x += dx
  stroke.y += dy
})
field.addEventListener('lostpointercapture', () => { stroke = null })

function restore() {
  for (const [n, chart] of charts.entries()) {
    try {
      if (localStorage.getItem(prefix + chart.dataset.chart) !== '1') continue
    } catch { storage = false; break }
    if (album.has(n)) continue
    album.add(n)
    spots[n].forEach((_, i) => marks[n].add(i))
  }
  catalogue()
}
restore()
const target = new URLSearchParams(location.search).get('sky')
const selected = charts.findIndex(c => c.dataset.chart === target)
openChart(selected < 0 ? 0 : selected, false)
window.addEventListener('pageshow', e => {
  if (e.persisted) {
    restore()
    openChart(index, false)
  }
})
window.addEventListener('storage', e => {
  if (e.key?.startsWith(prefix) && e.newValue === '1') {
    const wasLit = album.has(index)
    restore()
    if (!wasLit && album.has(index)) openChart(index, false)
  }
})

print.addEventListener('click', async () => {
  print.disabled = true
  message.textContent = '正在把星光印到纸上…'
  try {
    const { printSky } = await import('./star-print.js')
    await printSky(charts, new Set(album), index)
    message.textContent = '星图已印好，请查看下载。'
  } catch { message.textContent = '星图还没印好，请再试一次。' }
  finally { print.disabled = false }
})

// A shared name is part of a URL fragment. It is never used as HTML, a
// request, an article ID, or a file name. Keep the landscape off this page's
// normal request path, including for a fully collected star chart.
const isMorning = () => /^#dawn(?:=|$)/.test(location.hash)
let morning, openedHash
async function sunrise() {
  openedHash = location.hash
  if (!dawn.open) {
    dawn.showModal()
    find('#dawn-title').focus({ preventScroll: true })
  }
  try {
    morning ??= Promise.all([import('./dawn.js'), import('./dawn-scene.js')])
      .then(([{ morningDesk }, { drawDawn }]) => morningDesk(dawn, drawDawn))
    const show = await morning
    if (dawn.open) show(location.hash)
  } catch {
    morning = null
    find('.dawn-line').textContent = '海上起雾了。请检查网络，稍后再试一次。'
  }
}
find('.little-moon').addEventListener('click', sunrise)
find('.see-dawn').addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
  event.preventDefault()
  sunrise()
})
dawn.addEventListener('close', () => {
  if (!dawn.open && isMorning() && location.hash === openedHash) {
    history.replaceState(null, '', location.pathname + location.search)
  }
})
window.addEventListener('hashchange', () => {
  if (isMorning()) sunrise()
  else if (dawn.open) dawn.close()
})
if (isMorning()) sunrise()
