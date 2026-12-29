const root = document.querySelector('.studio')
const find = selector => root.querySelector(selector)
const all = selector => [...root.querySelectorAll(selector)]
const routes = JSON.parse(root.dataset.trips)
const stations = new Map(Object.entries(JSON.parse(root.dataset.stations)))
const finder = find('.viewfinder svg')
const frames = all('[data-frame]')
const picks = all('[data-pick]')
const portraits = all('.portraits button > svg > use')
const guest = find('.little-guest')
const poses = ['挥手合影', '眨眼合影', '碰了碰鼻尖']
const film = find('#photos')
const title = find('#photos-title')
const original = title.textContent
const shutter = find('.shutter')
const manual = film.querySelector('input')
const status = film.querySelector('[role=status]')
const copy = find('[data-copy-photo]')
const models = all('[data-pup]').map(group => ({
  buttons: [...group.querySelectorAll('[data-item]')],
  target: find('[data-cycle=' + group.dataset.pup + ']'),
  hats: all('[data-hat=' + group.dataset.pup + ']'),
  label: group.querySelector('legend span')
}))
let route, fromLink, current = 0, session = 0

// Rapid key repeats can exhaust a browser's history update limit. The
// copy button always builds its link directly from the current selection.
function replaceHash(hash) {
  if (location.hash === hash) return
  try { history.replaceState(history.state, '', hash) }
  catch (error) { if (error.name !== 'SecurityError') throw error }
}

// A third, much smaller, pup borrows a matching hat on the last exposure.
function matchingHats() {
  const hat = models[0].item.dataset.item
  return hat !== 'plain' && hat === models[1].item.dataset.item
}

function wear(model, item) {
  for (const button of model.buttons) button.setAttribute('aria-pressed', String(button === item))
  for (const hat of model.hats) hat.setAttribute('href', '#wear-' + item.dataset.item)
  model.label.textContent = item.title
  model.item = item
  // The browser can print the strip even with the dialog closed.
  if (matchingHats()) guest.setAttribute('href', '#pup-little')
  else guest.removeAttribute('href')
}

for (const model of models) {
  model.item = model.buttons.find(b => b.getAttribute('aria-pressed') === 'true')
  for (const button of model.buttons) button.addEventListener('click', () => wear(model, button))
  model.target.addEventListener('click', () => {
    const next = (model.buttons.indexOf(model.item) + 1) % model.buttons.length
    wear(model, model.buttons[next])
  })
}
find('[data-mix]').addEventListener('click', () => {
  for (const model of models) {
    const others = model.buttons.filter(button => button !== model.item)
    wear(model, others[Math.floor(Math.random() * others.length)])
  }
})

function preview(n) {
  current = n
  frames.forEach((button, i) => button.setAttribute('aria-pressed', String(i === n)))
  for (const portrait of portraits) portrait.setAttribute('href', '#portrait-' + n)
  finder.querySelector('use').setAttribute('href', '#shot-' + n)
  finder.setAttribute('aria-label', '小白和斑斑在' + stations.get(route[n]).name + poses[n])
}

function travel(ids) {
  route = ids
  const views = all('.backdrop')
  const visitors = all('.guest')
  ids.forEach((id, n) => {
    views[n].setAttribute('href', '#view-' + id)
    visitors[n].setAttribute('href', '#guest-' + id)
    const { name } = stations.get(id)
    frames[n].querySelector('span').textContent = name
    picks[n].querySelector('span').textContent = name
    picks[n].setAttribute('aria-label', name + '，' + poses[n])
  })
  for (const link of all('.photo-map')) link.href = '/walk/#via=' + ids.join('.')
  preview(0)
}

frames.forEach((button, n) => button.addEventListener('click', () => preview(n)))
find('[data-trip-next]').addEventListener('click', () => {
  const index = routes.findIndex(ids => ids.join('.') === route.join('.'))
  travel(routes[(index + 1) % routes.length])
  replaceHash('#via=' + route.join('.'))
})

function select(n) {
  preview(n)
  manual.hidden = true
  status.textContent = ''
  picks.forEach((button, i) => button.setAttribute('aria-pressed', String(i === n)))
  find('.visitor').textContent = stations.get(route[n]).guest
  replaceHash(photoLink())
}
picks.forEach((button, n) => button.addEventListener('click', () => select(n)))

function photoLink() {
  const items = models.map(model => model.item.dataset.item)
  return '#photo=' + [...route, ...items, current + 1].join('.')
}

function shoot(frame) {
  const matching = matchingHats()
  title.textContent = matching ? title.dataset.surprise : original
  find('#photo-costumes').textContent = models.map(model => model.item.getAttribute('aria-label') + '。').join('')
  fromLink = frame !== undefined
  session++
  select(frame ?? (matching ? 2 : current))
  if (!film.open) film.showModal()
  film.scrollTop = 0
}
shutter.addEventListener('click', () => shoot())
film.addEventListener('close', () => {
  if (film.open) return
  session++
  if (location.hash.startsWith('#photo=')) {
    replaceHash('#via=' + route.join('.'))
    const target = fromLink ? frames[current] : shutter
    target.focus()
  }
})

// Three destinations, two wardrobe IDs and the selected photo. Never
// interpolate arbitrary fragments into the SVG, even for a shared print.
function arrive() {
  const hash = location.hash
  if (route && (hash === '#top' || hash === '#main')) return
  const shared = hash.startsWith('#photo=')
  const tokens = shared ? hash.slice(7).split('.') : hash.startsWith('#via=') ? hash.slice(5).split('.') : []
  const ids = tokens.slice(0, 3)
  const valid = new Set(ids).size === 3 && ids.every(id => stations.has(id))
  const pair = models.map((model, i) => model.buttons.find(b => b.dataset.item === tokens[i + 3]))
  if (shared && tokens.length === 6 && /^[123]$/.test(tokens[5]) && valid && pair.every(Boolean)) {
    travel(ids)
    models.forEach((model, i) => wear(model, pair[i]))
    shoot(Number(tokens[5]) - 1)
  } else {
    if (film.open) film.close()
    travel(!shared && tokens.length === 3 && valid ? ids : routes[0])
  }
}
window.addEventListener('hashchange', arrive)
arrive()

copy.addEventListener('click', async () => {
  const hash = photoLink()
  const url = new URL('/booth/' + hash, location.origin).href
  const version = session
  manual.hidden = true
  try {
    await navigator.clipboard.writeText(url)
    if (session === version && hash === photoLink()) status.textContent = '链接已复制，朋友打开就能看到这三张合照。'
  } catch {
    if (session !== version || hash !== photoLink()) return
    manual.value = url
    manual.hidden = false
    manual.focus()
    manual.select()
    status.textContent = '请手动复制上面的合照链接。'
  }
})

for (const button of all('[data-export]')) button.addEventListener('click', async () => {
  if (button.disabled) return
  button.disabled = true
  const version = session
  // Freeze the art and the selected frame before loading the print tools.
  const art = new XMLSerializer().serializeToString(find('.negatives defs'))
  const notes = route.map(id => stations.get(id))
  const index = current
  const crop = button.dataset.export === 'strip' ? null : {
    view: button.querySelector('svg').getAttribute('viewBox'),
    name: button.querySelector('span').textContent
  }
  status.textContent = '正在准备图片…'
  try {
    const { develop } = await import('./booth-print.js')
    await develop(art, notes, index, crop)
    if (session === version) status.textContent = crop
      ? '头像已备好，请在下载里找找看。'
      : '相纸已备好。打印这一页，还能剪下两个圆头像。'
  } catch {
    if (session === version) status.textContent = '这张没有保存好，请再试一次。'
  } finally {
    button.disabled = false
  }
})
