import { paintLake } from './fishing-scene.js'

const find = s => document.querySelector(s)
const pond = find('.pond')
const lake = find('#water')
const cast = find('.cast')
const auto = find('.auto-reel input')
const journal = find('#journal')
const album = find('#album')
const letter = find('#letter')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const prefix = 'seal.fishing.'
let saved = true
let last

// Each fish keeps its first postmark. No visit log or player ID is needed.
const fish = [...journal.querySelectorAll('li')].map(li => {
  const button = li.querySelector('button')
  const item = {
    id: li.dataset.fish,
    name: button.querySelector('span').textContent,
    number: button.querySelector('small').textContent,
    image: button.querySelector('img'),
    note: li.querySelector('p').textContent,
    link: li.querySelector('a'),
    button
  }
  item.image.setAttribute('aria-hidden', 'true')
  button.addEventListener('click', () => readLetter(item))
  return item
})

function updateJournal() {
  for (const f of fish) {
    try {
      const stamp = localStorage.getItem(prefix + f.id)
      if (/^\d{4}\.\d\d\.\d\d$/.test(stamp)) f.date = stamp
    } catch { saved = false }
    f.button.disabled = !f.date
    f.button.querySelector('span').textContent = f.date ? f.name : '未遇见'
  }
  const count = fish.filter(f => f.date).length
  for (const badge of document.querySelectorAll('[data-count]')) badge.textContent = count + ' / ' + fish.length
  find('[data-plate]').hidden = count !== fish.length
  const tip = count === fish.length ? '全册集齐了！点鱼笺重读旧文。' : '钓到的鱼会在这里留下鱼笺。'
  find('.journal-info').textContent = tip + (saved ? '仅保存在当前浏览器。' : '当前无法存储，离开后可能丢失。')
}

function chooseFish() {
  const unseen = fish.filter(f => !f.date)
  // Open with the design document, then shuffle the middle pages without
  // repeats. Save the dragon for the last letter; every fish can return later.
  const pool = unseen.length > 1 ? unseen.slice(0, -1)
    : unseen.length ? unseen : fish.filter(f => f !== last)
  return !fish[0].date ? fish[0] : pool[Math.floor(Math.random() * pool.length)] || fish[0]
}

function landFish(caught) {
  const fresh = !caught.date
  if (fresh) {
    const now = new Date()
    caught.date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('.')
    try { localStorage.setItem(prefix + caught.id, caught.date) } catch { saved = false }
    updateJournal()
  }
  last = caught
  change('idle')
  readLetter(caught, fresh, fresh && fish.every(f => f.date))
}

function readLetter(item, fresh, completed) {
  const heading = album.open ? '虎溪鱼笺' : completed ? '全册集齐' : fresh ? '新鱼笺' : '又见面了'
  find('.letter-index').textContent = heading + '  ·  No. ' + item.number
  item.image.loading = 'eager'
  find('.portrait').src = item.image.src
  find('.portrait').alt = item.image.alt
  find('#fish-name').textContent = item.name
  find('.note').textContent = item.note
  const stamp = find('.postmark time')
  stamp.textContent = item.date
  stamp.dateTime = item.date.replaceAll('.', '-')
  find('.enclosure').replaceChildren(item.link.cloneNode(true))
  find('.fish-mail').href = '/postcards/?fish=' + encodeURIComponent(item.id)
  const again = find('[data-again]')
  again.textContent = album.open ? '返回鱼笺册' : completed ? '领取九鱼图' : '再钓一尾'
  again.onclick = () => {
    letter.close()
    if (album.open) return
    if (completed) album.showModal()
    else play()
  }
  find('[data-save]').onclick = () => download([item], letter)
  find('#letter .save-info').textContent = ''
  letter.showModal()
  letter.scrollTop = 0
}

async function download(items, dialog) {
  const status = dialog.querySelector('.save-info')
  status.textContent = ''
  try {
    const { saveCard } = await import('./fishing-card.js')
    await saveCard(items, find('.fishery').dataset.verse, find('.brand').textContent.trim())
  } catch {
    status.textContent = '保存失败，请确认插画加载完毕后重试。'
  }
}
find('[data-plate]').addEventListener('click', () => download(fish, album))
find('.album-button').addEventListener('click', () => {
  updateJournal()
  album.showModal()
})

// All phases share the same clock, including the movement of the float.
// Opening a dialog, switching tabs or suspending the browser pauses the cast.
const game = { state: 'idle', elapsed: 0, duration: 0, time: 0, x: .33, y: .73 }
function message() {
  const value = {
    idle: [last ? last.name + '游回了湖里' : '挑一处水面抛竿吧', auto.checked ? '鱼一咬钩，海豹就会帮你收竿。' : '等浮漂沉下去，再点一下收竿。', '抛竿'],
    cast: ['抛竿入水', '看那只红白相间的浮漂。', '抛竿中'],
    wait: ['鱼儿在靠近…', auto.checked ? '交给海豹，看看会钓起谁。' : '别着急，等浮漂沉下去。', '等鱼中'],
    bite: ['咬钩啦！', auto.checked ? '海豹正在帮你收竿。' : '现在点水面或按下收竿。', '收竿'],
    reel: ['钓到了！', '有一封信从水里冒了出来。', '收竿中'],
    miss: ['鱼儿溜走了', '再试一次，或打开自动收竿。', '再抛竿']
  }[game.state]
  find('.pond-status strong').textContent = value[0]
  find('.pond-status span').textContent = value[1]
  find('.cast span').textContent = value[2]
  cast.setAttribute('aria-disabled', String(['cast', 'wait', 'reel'].includes(game.state)))
}

function change(state, duration = 0) {
  Object.assign(game, { state, duration, elapsed: 0 })
  pond.dataset.state = state
  if (state === 'bite') cast.style.setProperty('--time', 1)
  message()
  wake()
}

function play(event) {
  if (document.querySelector('dialog[open]')) return
  if (game.state === 'bite') {
    game.catch = chooseFish()
    change('reel', calm.matches ? 80 : 930)
  } else if (!game.duration) {
    const rect = lake.getBoundingClientRect()
    game.x = event ? (event.clientX - rect.left) / rect.width : .24 + Math.random() * .15
    game.y = event ? (event.clientY - rect.top) / rect.height : .68 + Math.random() * .11
    change('cast', calm.matches ? 80 : 640)
  }
}

function advance() {
  switch (game.state) {
    case 'cast': change('wait', 1200 + Math.random() * 1400); break
    case 'wait': change('bite', 3200); break
    case 'bite': change('miss'); break
    case 'reel': landFish(game.catch); break
  }
}

// Settle after the first few seconds. A still page or an open journal
// shouldn't keep painting the canvas on a phone.
let previous = 0, frame = 0
function wake() {
  if (!frame) frame = requestAnimationFrame(animate)
}

function animate(now) {
  frame = 0
  if (document.hidden || document.querySelector('dialog[open]')) {
    previous = 0
    return
  }
  if (previous && now - previous < 30) return wake()
  const dt = previous ? Math.min(now - previous, 85) : 0
  previous = now
  game.time += dt
  game.elapsed += dt
  if (game.state === 'bite') {
    cast.style.setProperty('--time', 1 - game.elapsed / game.duration)
    if (auto.checked && game.elapsed > 550) play()
  }
  if (game.duration && game.elapsed >= game.duration) advance()
  paintLake(lake, game, calm.matches)
  if (game.duration || (!calm.matches && game.elapsed < 4800)) wake()
  else previous = 0
}

const observer = new MutationObserver(wake)
observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
for (const dialog of document.querySelectorAll('dialog')) observer.observe(dialog, { attributeFilter: ['open'] })
new ResizeObserver(wake).observe(lake)
document.addEventListener('visibilitychange', wake)
calm.addEventListener('change', wake)
cast.addEventListener('click', () => play())
lake.addEventListener('click', play)
auto.checked = calm.matches
auto.addEventListener('change', message)
document.addEventListener('keydown', e => {
  if (e.code !== 'Space' || e.defaultPrevented || e.isComposing || e.altKey || e.metaKey || e.ctrlKey
    || document.querySelector('dialog[open]') || e.target.closest('a, input, textarea, [contenteditable], button:not(.cast)')) return
  e.preventDefault()
  if (!e.repeat) play()
})

updateJournal()
find('[data-plate]').before(journal)
find('.album-button').hidden = false
find('.pond-controls').inert = false
message()
wake()
