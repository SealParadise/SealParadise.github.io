import { stationLink } from './itinerary.js'

const root = document.querySelector('.coast-walk')
const find = selector => root.querySelector(selector)
const map = find('.cape-art')
const presets = JSON.parse(root.dataset.routes)
const signposts = new Map([...map.querySelectorAll('[data-stop]')].map(link => {
  const [x, y] = link.getAttribute('transform').match(/\d+/g).map(Number)
  return [link.dataset.stop, {
    x, y, link, href: link.getAttribute('href'), name: link.querySelector('.place-name text').textContent,
    hint: link.dataset.hint, flag: link.querySelector('.flag text')
  }]
}))
const ticket = find('.walk-ticket')
const title = find('#route-name')
const intro = find('.walk-title p')
const greeting = intro.textContent
const rows = [...find('.directions').children]
const spinner = find('[data-spin]')
const plan = find('[data-plan]')
const edit = find('.route-edit')
const slots = [...edit.querySelectorAll('li')].map(row => {
  const text = row.querySelector('span')
  return { row, text, prompt: text.textContent, remove: row.querySelector('button') }
})
const done = find('[data-done]')
const status = find('.walk-print p')
const message = status.textContent
const print = find('[data-save]')
const manual = document.createElement('input')
manual.hidden = true
manual.readOnly = true
manual.setAttribute('aria-label', '手动复制散步路线')
status.before(manual)

let path, draft, current, rotation
const key = route => route.join('.')
const fragment = route => '#via=' + key(route)

// Bow the trail around intervening labels. A direct line from the pond to
// the meadow, for instance, would otherwise run through the library.
function leg(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y
  const length = Math.hypot(dx, dy)
  let best = Infinity, curve
  for (const bend of [50, -50, 135, -135, 240, -240, 326, -326]) {
    const cx = Math.round((a.x + b.x) / 2 + bend * dy / length)
    const cy = Math.round((a.y + b.y) / 2 - bend * dx / length)
    let cost = Math.abs(bend)
    for (let j = 1; j < 15; j++) {
      const t = j / 15, s = 1 - t
      const x = s*s*a.x + 2*t*s*cx + t*t*b.x
      const y = s*s*a.y + 2*t*s*cy + t*t*b.y
      if (x < 22 || x > 778 || y < 22 || y > 714) cost += 600
      for (const p of signposts.values()) {
        if (p === a || p === b) continue
        cost += Math.max(0, 116 - Math.hypot(p.x - x, p.y + 12 - y))
      }
    }
    if (cost < best) { best = cost; curve = 'Q' + cx + ' ' + cy + ' ' + b.x + ' ' + b.y }
  }
  return curve
}

function draw(ids) {
  const points = ids.map(id => signposts.get(id))
  let d = ''
  if (points.length > 1) {
    d = 'M' + points[0].x + ' ' + points[0].y
    for (let i = 1; i < points.length; i++) d += leg(points[i-1], points[i])
  }
  find('#is-course').setAttribute('d', d)
  for (const [id, { link, flag, name, hint }] of signposts) {
    const index = ids.indexOf(id)
    if (index < 0) delete link.dataset.index
    else link.dataset.index = index + 1
    flag.textContent = index < 0 ? '' : index + 1
    link.setAttribute('aria-label', name + (index < 0 ? '' : ' ' + (index + 1) + ' 号站') + (draft ? '' : '，' + hint))
    if (draft) link.setAttribute('aria-pressed', String(index >= 0))
    else link.removeAttribute('aria-pressed')
  }
  if (draft) {
    for (const [n, { row, text, prompt, remove }] of slots.entries()) {
      row.classList.toggle('chosen', !!points[n])
      remove.hidden = !points[n]
      text.textContent = points[n]?.name || prompt
      remove.setAttribute('aria-label', '移除' + text.textContent)
    }
    const order = points.map(p => p.name).join(' → ')
    find('.route-edit p').textContent = order
      ? order + (ids.length === 3 ? '' : '，再选' + (3 - ids.length) + '站。') : '先选一个喜欢的地方出发吧。'
    done.disabled = ids.length !== 3
  }
}

function show(ids) {
  path = ids
  for (const link of root.querySelectorAll('.trip-photo, .embark')) {
    link.setAttribute('href', link.pathname + fragment(ids))
  }
  current = presets.findIndex(([, ...list]) => key(list) === key(path))
  title.textContent = current < 0 ? '三站小旅行' : presets[current][0]
  find('.route-owner').textContent = current < 0 ? '自选路线' : '小海豹带路'
  for (const [i, row] of rows.entries()) {
    const place = signposts.get(path[i])
    row.querySelector('a').href = stationLink(path, i)
    row.querySelector('strong').textContent = place.name
    row.querySelector('small').textContent = place.hint
  }
  manual.hidden = true
  status.textContent = message
  draw(path)
}

function choose(ids) {
  history.replaceState(null, '', fragment(ids))
  show(ids)
}
function readRoute() {
  const ids = location.hash.startsWith('#via=') ? location.hash.slice(5).split('.') : []
  if (ids.length === 3 && new Set(ids).size === 3 && ids.every(id => signposts.has(id))) return ids
  return presets[0].slice(1)
}
function cycle() {
  const next = (current + 1) % presets.length
  choose(presets[next].slice(1))
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rotation?.cancel()
    rotation = find('.needle').animate([{ transform: 'rotate(24deg)' }, { transform: 'rotate(384deg)' }],
      { duration: 840, easing: 'cubic-bezier(.16,.84,.24,1.17)' })
  }
}
function editing(active) {
  draft = active ? [] : null
  edit.hidden = !active
  ticket.hidden = active
  plan.hidden = active
  intro.textContent = active ? '依次点三个地名，重复点选可以取消。' : greeting
  spinner.disabled = active
  for (const { link } of signposts.values()) {
    if (active) link.setAttribute('role', 'button')
    else link.removeAttribute('role')
  }
  draw(draft || path)
  if (active) signposts.values().next().value.link.focus({ preventScroll: true })
  else plan.focus({ preventScroll: true })
}
slots.forEach(({ remove }, n) => remove.addEventListener('click', () => {
  const link = signposts.get(draft[n]).link
  toggle(link)
  link.focus({ preventScroll: true })
}))
function toggle(link) {
  const id = link.dataset.stop
  const i = draft.indexOf(id)
  if (i >= 0) draft.splice(i, 1)
  else if (draft.length < 3) draft.push(id)
  else {
    find('.route-edit p').textContent = '三站都选好了。想换一站，再点一下它就行。'
    return
  }
  draw(draft)
}
for (const { link } of signposts.values()) {
  link.addEventListener('click', e => {
    if (!draft) return
    e.preventDefault()
    toggle(link)
  })
  link.addEventListener('keydown', e => {
    if (draft && e.key === ' ') {
      e.preventDefault()
      toggle(link)
    }
  })
}
spinner.addEventListener('click', cycle)
find('[data-route]').addEventListener('click', cycle)
plan.addEventListener('click', () => editing(true))
find('[data-cancel]').addEventListener('click', () => editing(false))
done.addEventListener('click', () => {
  if (draft?.length !== 3) return
  const selected = draft
  editing(false)
  choose(selected)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && draft && !document.querySelector('dialog[open]')) editing(false)
})
window.addEventListener('hashchange', () => {
  if (location.hash === '#top' || location.hash === '#main') return
  if (draft) editing(false)
  show(readRoute())
})

find('[data-share]').addEventListener('click', async () => {
  const selected = path
  const url = new URL('/walk/' + fragment(selected), location.origin).href
  try {
    await navigator.clipboard.writeText(url)
    if (selected === path) status.textContent = '路线已复制，发给朋友就能照着走啦。'
  } catch {
    if (selected !== path) return
    manual.hidden = false
    manual.value = url
    manual.focus()
    manual.select()
    status.textContent = '请手动复制上面的路线链接。'
  }
})
print.addEventListener('click', async () => {
  if (print.disabled) return
  print.disabled = true
  const selected = path
  const drawing = map.cloneNode(true)
  drawing.classList.toggle('evening', document.documentElement.dataset.theme === 'dark')
  const name = title.textContent
  status.textContent = '正在折好地图…'
  try {
    const { souvenir } = await import('./walk-print.js')
    await souvenir(drawing, name, selected, selected.map(id => signposts.get(id)))
    if (path === selected) status.textContent = '散步图已备好，请在下载里找找看。'
  } catch {
    if (path === selected) status.textContent = '地图没有保存好，请再试一次。'
  } finally { print.disabled = false }
})
show(readRoute())
