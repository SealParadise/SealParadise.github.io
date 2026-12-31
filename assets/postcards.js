import { encodeCard, decodeCard, limits, localDate } from './postcard-data.js'
import { printCard, saveCard } from './postcard-print.js'
import { stampBooks } from './festival-books.js'

const find = selector => document.querySelector(selector)
const office = find('.post-office')
const all = selector => [...office.querySelectorAll(selector)]
const desk = find('.postal-desk')
const words = find('#words')
const to = find('#recipient')
const from = find('#sender')
const article = find('#enclosed')
const canvas = find('#card')
const mark = find('#cancellation')
const link = find('.attachment')
const save = find('#save-postcard')
const status = find('#mail-status')
const manual = find('#share-url')
const picker = find('#fish-stamps')
const seasons = find('#season-stamps')
const skies = find('#sky-stamps')
const books = stampBooks(seasons, linkToBook)
const envelope = find('.envelope')
const blank = find('#office-note').textContent
const scenes = new Map(all('[data-scene]').map(button => [button.dataset.scene, {
  button, place: button.querySelector('span').textContent, notes: JSON.parse(button.dataset.notes),
  image: new Image()
}]))
const fish = new Map(all('[data-fish]').map(b => [b.dataset.fish, b]))
const holidays = new Map(all('[data-holiday]').map(b => ['fest-' + b.dataset.holiday, b]))
const stars = new Map(all('[data-sky]').map(b => ['star-' + b.dataset.sky, b]))
const stamps = new Map([...all('[data-stamp]').map(b => [b.dataset.stamp, b]), ...fish, ...holidays, ...stars])
const articles = new Map([...article.options].filter(o => o.value).map(o => [o.value, o]))
const query = new URLSearchParams(location.search)
let scene = scenes.keys().next().value
let chosenStamp
let draft = ''
let letter
let preview
let frame
let opening
let sample = false

// Leave the large paintings unloaded until the reader chooses a scene.
for (const full of all('.full-art')) {
  const item = scenes.get(full.dataset.art)
  item.src = full.dataset.painting
  item.original = full.href
  item.image.onload = item.image.onerror = schedule
}

function writing() {
  return {
    scene, stamp: chosenStamp || scenes.get(scene).button.dataset.defaultStamp,
    to: to.value.trim() || to.placeholder, from: from.value.trim() || from.placeholder,
    note: words.value.trim().split('\n', limits.lines).join('\n'), post: article.value, date: localDate()
  }
}

function loadStamp(postage) {
  const image = postage.querySelector('img')
  image.loading = 'eager'
  return image
}

// In particular, never fetch an image or create a link from arbitrary text
// in a received message. Resolve its IDs against the static page instead.
function paint() {
  frame = 0
  if (desk.hidden) return
  const card = letter || writing()
  const { image, place, button, src, original } = scenes.get(card.scene)
  if (!image.src) image.src = src
  const postage = stamps.get(card.stamp)
  const picture = loadStamp(postage)
  const enclosure = articles.get(card.post)
  const title = enclosure?.textContent
  const hasFish = fish.has(card.stamp)
  const materials = [image, picture]
  // Dimensions can be available before the full scene is ready to print.
  save.disabled = materials.some(img => !img.complete || !img.naturalWidth)
  find('#art-warning').hidden = !materials.some(img => img.complete && !img.naturalWidth)
  const width = canvas.parentElement.clientWidth
  preview = {
    card, landscape: image.complete && image.naturalWidth ? image : button.querySelector('img'),
    stamp: picture, fish: hasFish, place, title, original, compact: width < 520
  }
  const strip = printCard(canvas, mark, preview, Math.round(width * Math.max(2, devicePixelRatio)))
  link.hidden = !title
  if (title) {
    link.style.height = strip * 100 + '%'
    link.href = card.post
    link.querySelector('span').textContent = title
  }
  const stampName = hasFish ? postage.textContent.trim() + '邮票' : picture.alt
  canvas.setAttribute('aria-label', [button.dataset.alt, '给 ' + card.to, card.note, '署名 ' + card.from,
    place, card.date, stampName, title].filter(Boolean).join('　'))
  canvas.hidden = false
}

function schedule() {
  if (!frame && !desk.hidden) frame = requestAnimationFrame(paint)
}

function reflect() {
  const { stamp } = writing()
  for (const [id, { button }] of scenes) button.setAttribute('aria-pressed', String(scene === id))
  for (const [id, b] of stamps) b.setAttribute('aria-pressed', String(stamp === id))
  find('#choose-fish span').textContent = fish.get(stamp)?.textContent.trim() || '虎溪鱼票'
  find('#choose-fish').classList.toggle('chosen', fish.has(stamp))
  find('#choose-season span').textContent = holidays.get(stamp)?.textContent.trim() || '节日票'
  find('#choose-season').classList.toggle('chosen', holidays.has(stamp))
  find('#choose-sky span').textContent = stars.get(stamp)?.textContent.trim() || '星光票'
  find('#choose-sky').classList.toggle('chosen', stars.has(stamp))
  const over = words.value.trim().split('\n').length > limits.lines
  words.setCustomValidity(over ? '请把留言写在五行以内。' : words.value.trim() ? '' : '先写几句话吧。')
  find('#word-count').textContent = over ? '最多五行' : words.value.length + ' / ' + limits.note
  find('#suggest span').textContent = draft && draft !== words.value ? '换回原文' : '换一句'
  find('.include span').textContent = article.value ? '保存图片时附原文二维码' : '可选'
  schedule()
}

for (const [id, { button, notes }] of scenes) {
  button.addEventListener('click', () => {
    if (id === scene) return
    if (scenes.get(scene).notes.includes(words.value) || !words.value.trim()) words.value = notes[0]
    scene = id
    reflect()
  })
}
for (const [id, button] of stamps) {
  button.addEventListener('click', () => {
    chosenStamp = id
    button.closest('dialog')?.close()
    reflect()
  })
}

find('#suggest').addEventListener('click', () => {
  const notes = scenes.get(scene).notes
  const current = notes.indexOf(words.value)
  if (draft && draft !== words.value) {
    words.value = draft
    draft = ''
  } else {
    if (current < 0) draft = words.value
    words.value = notes[(current + 1) % notes.length]
  }
  reflect()
})

function updateCollection() {
  for (const [id, button] of fish) {
    let caught = false
    try { caught = /^\d{4}\.\d\d\.\d\d$/.test(localStorage.getItem('seal.fishing.' + id)) } catch { /* A fish can still arrive directly from the lake. */ }
    button.disabled = !caught && id !== query.get('fish')
    button.title = button.disabled ? '还没钓到' : button.textContent.trim()
    button.setAttribute('aria-label', button.title)
  }
}
find('#choose-fish').addEventListener('click', () => {
  updateCollection()
  picker.showModal()
})

function updateStars() {
  for (const button of stars.values()) {
    const id = button.dataset.sky
    let lit = query.get('sky') === id
    try { lit ||= localStorage.getItem('seal.sky.' + id) === '1' } catch { /* A direct visit is enough. */ }
    button.disabled = !lit
    button.setAttribute('aria-label', button.textContent.trim() + (lit ? '星光票' : '，还没点亮'))
  }
}
find('#choose-sky').addEventListener('click', () => {
  updateStars()
  skies.showModal()
})

function linkToBook(id) {
  seasons.querySelector('a').href = '/?festival' + (id === 'coast' ? '' : '=' + id)
}
function updateSeasons() {
  for (const button of holidays.values()) {
    const id = button.dataset.holiday
    let earned = false
    try { earned = localStorage.getItem('seal.festival.' + id) === '1' } catch { /* The direct link works too. */ }
    button.disabled = !earned && query.get('festival') !== id
    button.classList.toggle('collected', earned)
    button.setAttribute('aria-label', button.textContent.trim() + (button.disabled ? '，待收集' : '纪念邮票'))
  }
  books.count(b => b.classList.contains('collected'))
}
find('#choose-season').addEventListener('click', () => {
  updateSeasons()
  const chosen = holidays.get(chosenStamp)
  if (chosen) books.select(chosen.closest('[data-volume]').dataset.volume)
  linkToBook(books.current)
  seasons.showModal()
  seasons.scrollTop = 0
})
window.addEventListener('storage', () => {
  if (skies.open) updateStars()
  if (picker.open) updateCollection()
  if (seasons.open) updateSeasons()
})

function display(mode, moveFocus = true) {
  clearTimeout(opening)
  const writing = mode === 'write'
  const closed = mode === 'arrival'
  const ready = mode === 'ready'
  office.dataset.mode = mode
  find('#office-note').textContent = writing ? blank : ready ? '邮戳盖好啦，把链接发给朋友就能拆信。'
    : '一张从' + scenes.get(letter.scene).place + '寄来的明信片。'
  find('.sample-link').hidden = !writing
  find('.edit-link').hidden = !ready && !sample
  find('.edit-link span').textContent = ready ? '返回修改' : '回到写信桌'
  find('.arrival').hidden = !closed
  find('.paperwork').hidden = find('.landscapes').hidden = !writing
  desk.hidden = closed
  mark.hidden = writing
  find('.outbox').hidden = writing || closed
  find('#link-tip').hidden = find('#copy-postcard').hidden = !ready
  find('#reply').hidden = ready
  find('#reply span').textContent = sample ? '我也写一张' : '写张回信'
  status.textContent = ''
  manual.hidden = true
  manual.value = ''
  if (letter?.post && !articles.has(letter.post)) status.textContent = '随信附上的文章已经搬走了。'
  if (closed) {
    envelope.classList.remove('opening')
    const item = scenes.get(letter.scene)
    if (!item.image.src) item.image.src = item.src
    // Prepare just the enclosed stamp while the envelope is still sealed.
    loadStamp(stamps.get(letter.stamp))
    envelope.querySelector('.peek').src = item.button.querySelector('img').src
    envelope.querySelector('.address').textContent = '给 ' + letter.to
  } else {
    save.disabled = true
    reflect()
  }
  if (moveFocus) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const focusInput = writing && matchMedia('(min-width: 731px) and (pointer: fine)').matches
    const target = closed ? envelope : focusInput ? to : find('h1')
    target.focus({ preventScroll: true })
  }
}

desk.addEventListener('input', event => {
  if (event.target === words) draft = ''
  reflect()
})
desk.addEventListener('submit', event => {
  event.preventDefault()
  if (office.dataset.mode !== 'write') return
  letter = writing()
  display('ready')
})

find('.edit-link').addEventListener('click', () => {
  sample = false
  letter = null
  display('write')
})
find('.sample-link').addEventListener('click', () => {
  sample = true
  letter = {
    ...writing(), scene: 'huxi', stamp: 'dragon', to: '路过海边的你', from: '小海豹',
    note: '龙鲤今天又绕了远路。\n它带着你的信，去看了晚霞。',
    post: scenes.get('huxi').button.dataset.post
  }
  display('arrival')
})
envelope.addEventListener('click', () => {
  if (envelope.classList.contains('opening')) return
  envelope.classList.add('opening')
  opening = setTimeout(() => display('read'), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 780)
})
find('#reply').addEventListener('click', () => {
  if (!sample) {
    to.value = letter.from
    from.value = letter.to
    scene = letter.scene
    chosenStamp = undefined
    words.value = scenes.get(scene).notes[0]
    draft = ''
    article.value = ''
    history.pushState(null, '', location.pathname)
  }
  sample = false
  letter = null
  display('write')
})

find('#copy-postcard').addEventListener('click', async () => {
  const url = new URL(location.pathname, location.origin)
  url.hash = encodeCard(letter)
  try {
    await navigator.clipboard.writeText(url.href)
    status.textContent = '已复制，发给朋友就能拆信了。'
  } catch {
    manual.hidden = false
    manual.value = url.href
    manual.focus()
    manual.select()
    status.textContent = '请手动复制上方的完整链接。'
  }
})
save.addEventListener('click', async () => {
  if (save.hasAttribute('aria-busy')) return
  save.setAttribute('aria-busy', 'true')
  status.textContent = '正在印明信片…'
  try {
    await saveCard(preview)
    status.textContent = '已生成明信片，请查看下载。'
  } catch { status.textContent = '图片保存失败，请再试一次。' }
  finally { save.removeAttribute('aria-busy') }
})

function receive(moveFocus) {
  const incoming = decodeCard(location.hash)
  const valid = incoming && scenes.has(incoming.scene) && stamps.has(incoming.stamp)
  sample = false
  letter = valid ? incoming : null
  const warning = find('#mail-warning')
  warning.hidden = valid || ['', '#top', '#main', '#searchModal'].includes(location.hash)
  warning.textContent = '这封信的链接可能不完整，请寄信人再复制一次。'
  display(valid ? 'arrival' : 'write', moveFocus)
}

const post = query.get('post')
const catchId = query.get('fish')
const festival = 'fest-' + query.get('festival')
const sky = 'star-' + query.get('sky')
if (articles.has(post)) {
  article.value = post
  for (const [id, { button }] of scenes) if (button.dataset.post === post) scene = id
}
if (scenes.has(query.get('scene'))) scene = query.get('scene')
words.value = scenes.get(scene).notes[0]
if (fish.has(catchId)) {
  const preset = fish.get(catchId).dataset
  scene = 'huxi'
  chosenStamp = catchId
  article.value = preset.post
  words.value = preset.note
} else if (holidays.has(festival)) {
  const preset = holidays.get(festival).dataset
  chosenStamp = festival
  scene = preset.place
  words.value = preset.note
} else if (stars.has(sky)) {
  const preset = stars.get(sky).dataset
  scene = 'stars'
  chosenStamp = sky
  article.value = preset.post
  words.value = preset.note
}

find('.post-gallery').hidden = true
for (const image of office.querySelectorAll('img')) {
  image.addEventListener('load', schedule)
  image.addEventListener('error', schedule)
}
document.fonts.ready.then(schedule)
new ResizeObserver(schedule).observe(find('.print-area'))
// Keep the message fragment intact when using the two in-page jump links.
for (const jump of document.querySelectorAll('a[href="#top"], a[href="#main"]')) {
  jump.addEventListener('click', event => {
    event.preventDefault()
    const target = find(jump.hash)
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  })
}
window.addEventListener('hashchange', () => receive(true))
receive(false)
