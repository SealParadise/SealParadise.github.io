import { destination, getMark, leafIcon, leaves, markPrefix, saveMark } from './marks.js'

const root = document.querySelector('.stacks')
const find = selector => root.querySelector(selector)
const all = selector => [...root.querySelectorAll(selector)]
const rooms = all('.library-room')
const walks = all('.guide-page')
const links = all('.room-links a')
const volumes = all('.volume')
const cards = all('.catalog-group li')
const groups = all('.catalog-group')
const byPath = new Map(cards.map(item => [item.querySelector('a').pathname, item]))
const shelf = find('.saved-books')
const counter = find('[data-shelf-count]')
const status = find('.shelf-status span')
const undo = find('.shelf-status button')
const backup = find('[data-backup]')
const search = find('.catalog-tools input')
const filter = find('.catalog-tools select')
const ticket = find('#loan')
let openBook = walks[0]
let sort = 'new'
let removed
let order = []
let current

const nameOf = item => item.querySelector('a span').textContent
const seriesOf = item => item.closest('section').querySelector('h2 span').textContent
const labelOf = item => item.querySelector('small').textContent
const symbol = id => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${id}"></use></svg>`
const day = time => new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
  .format(time).replaceAll('/', '.')

function choose(hash, move = false) {
  const id = hash.slice(1)
  const walk = walks.find(page => page.id === id)
  const room = rooms.find(section => section.id === id) || rooms[0]
  if (walk) openBook = walk
  for (const section of rooms) section.hidden = room !== section
  for (const page of walks) page.hidden = page !== openBook
  for (const a of links.concat(volumes)) {
    if (a.hash === '#' + room.id || a.hash === '#' + openBook.id) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  }
  if (move) {
    const target = walk ? openBook : find('.room-links')
    const header = document.querySelector('.site-header').offsetHeight
    const box = target.getBoundingClientRect()
    if (box.top < header || box.top > innerHeight * .68) target.scrollIntoView({ block: 'start' })
  }
}
for (const link of [...links, ...volumes, find('.empty-shelf a')]) {
  link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    choose(link.hash, true)
    if (link.closest('.empty-shelf')) search.focus({ preventScroll: true })
  })
}
window.addEventListener('hashchange', () => {
  if (location.hash !== '#top' && location.hash !== '#main') choose(location.hash)
})

const index = cards.map(item => {
  const { summary, category, date, pdf, pages } = item.dataset
  return { item, pdf, pages, text: [item.querySelector('a').textContent, seriesOf(item), summary, category, date].join(' ').toLowerCase() }
})

function filterBooks() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const choice = filter.value
  let count = 0
  for (const { item, text, pdf, pages } of index) {
    const match = choice === 'all' || (choice === 'web' && !pdf) || (choice === 'pdf' && pdf) ||
      (choice === 'short' && pdf && pages && Number(pages) <= 10)
    item.hidden = !match || !words.every(word => text.includes(word))
    if (!item.hidden) count++
  }
  for (const group of groups) group.hidden = !group.querySelector('li:not([hidden])')
  const topics = groups.filter(group => !group.hidden).length
  find('.catalog-tools p').textContent = topics + ' 个主题 · ' + count + ' 篇文章'
  find('.empty-catalog').hidden = !!count
}
search.addEventListener('input', filterBooks)
filter.addEventListener('change', filterBooks)
search.addEventListener('keydown', event => {
  if (!event.isComposing && event.key === 'Enter') find('#catalog li:not([hidden]) a')?.click()
})

function takeOff(path, mark, button) {
  if (JSON.stringify(getMark(path)) !== JSON.stringify(mark)) {
    status.textContent = '这枚书签刚刚在别处改过，已刷新书架。'
    updateShelf()
    return
  }
  if (!saveMark(path, null)) {
    status.textContent = '没能取下这枚书签，请检查存储权限。'
    return
  }
  removed = { path, mark }
  status.textContent = '已取下《' + nameOf(byPath.get(path)) + '》的书签。'
  undo.hidden = false
  const hadFocus = document.activeElement === button
  updateShelf()
  if (hadFocus) undo.focus({ preventScroll: true })
}

undo.addEventListener('click', () => {
  if (!removed) return
  const { path, mark } = removed
  if (getMark(path)) status.textContent = '这篇文章已经夹上了新的书签。'
  else if (saveMark(path, mark)) status.textContent = '书签已放回原处。'
  else {
    status.textContent = '没能放回书签，请检查存储权限。'
    return
  }
  removed = null
  undo.hidden = true
  updateShelf()
  const link = [...shelf.querySelectorAll('h2 a')].find(a => a.pathname === path)
  link?.focus()
})

function savedBook({ item, path, mark }) {
  const title = nameOf(item)
  const li = document.createElement('li')
  li.className = 'panel'
  li.innerHTML = leafIcon(mark.leaf) + `<div>
    <h2><a></a></h2><time></time><p></p>
    <footer><a><span></span></a><button type="button">取下</button></footer>
  </div>`
  const get = selector => li.querySelector(selector)
  get('h2 a').textContent = title
  get('h2 a').href = path
  get('time').dateTime = new Date(mark.time).toISOString()
  get('time').textContent = leaves[mark.leaf] + '  ·  ' + day(mark.time)
  get('p').hidden = !mark.note
  get('p').textContent = mark.note
  const { pdf, pages } = item.dataset
  const dest = destination(path, mark, pdf && path + pdf, Number(pages))
  const resume = get('footer a')
  resume.href = dest.href
  resume.querySelector('span').textContent = (dest.pdf ? '打开 ' : '接着读 · ') + dest.label
  if (dest.pdf) {
    resume.target = '_blank'
    resume.rel = 'noopener noreferrer'
  }
  resume.insertAdjacentHTML('beforeend', symbol(dest.pdf ? 'external' : 'arrow'))
  const button = get('button')
  button.setAttribute('aria-label', '取下《' + title + '》的书签')
  button.addEventListener('click', () => takeOff(path, mark, button))
  return li
}

function updateShelf() {
  const saved = []
  try { localStorage.getItem(markPrefix) } catch {
    backup.hidden = true
    find('.empty-shelf p').textContent = '浏览器暂不允许读取书签。你仍然可以翻阅书单，或把喜欢的借书卡存成图片。'
    return
  }
  backup.hidden = false
  for (const [path, item] of byPath) {
    const mark = getMark(path)
    if (mark) saved.push({ item, path, mark })
  }
  const kinds = Object.keys(leaves)
  saved.sort((a,b) => (sort === 'leaf' && kinds.indexOf(a.mark.leaf) - kinds.indexOf(b.mark.leaf)) ||
    b.mark.time - a.mark.time)
  shelf.replaceChildren(...saved.map(savedBook))
  counter.hidden = !saved.length
  counter.textContent = saved.length
  find('.empty-shelf').hidden = !!saved.length
  find('.shelf-intro p').hidden = find('.shelf-order').hidden = !saved.length
}

backup.addEventListener('click', async () => {
  if (backup.hasAttribute('aria-busy')) return
  backup.setAttribute('aria-busy', 'true')
  try {
    const { moveShelf } = await import('./backup.js')
    if (!find('#shelf').hidden && !document.querySelector('dialog[open]')) {
      moveShelf(root, byPath, nameOf, updateShelf)
    }
  } catch {
    status.textContent = '暂时打不开备份工具，请稍后再试。'
  } finally { backup.removeAttribute('aria-busy') }
})

for (const button of all('[data-sort]')) button.addEventListener('click', () => {
  sort = button.dataset.sort
  for (const b of all('[data-sort]')) b.setAttribute('aria-pressed', String(b === button))
  updateShelf()
})
window.addEventListener('storage', e => {
  if (e.key === null || e.key.startsWith(markPrefix)) updateShelf()
})
window.addEventListener('pageshow', e => {
  if (e.persisted) {
    filterBooks()
    updateShelf()
  }
})

// Draw without replacement. Each card links to a full article, never a PDF.
function draw() {
  if (!order.length) order = cards.slice()
  const choices = order.filter(item => item !== current)
  const item = choices[Math.floor(Math.random() * choices.length)] || order[0]
  order.splice(order.indexOf(item), 1)
  openCard(item)
}
function openCard(item) {
  current = item
  const { cover, previewCover, focus, date, size } = item.dataset
  find('.loan-id').textContent = 'Nº ' + String(cards.indexOf(item) + 1).padStart(3, '0')
  const image = find('.loan-art img')
  image.style.objectPosition = focus || ''
  image.src = previewCover || cover
  find('.ink-seal b').textContent = day(Date.now())
  find('.loan-label').textContent = [date, labelOf(item), size].filter(Boolean).join(' · ')
  find('#loan-title').textContent = nameOf(item)
  find('.loan-blurb').textContent = item.dataset.summary
  find('[data-read]').href = item.querySelector('a').href
  find('.print-result').textContent = ''
  if (!ticket.open) {
    ticket.showModal()
    find('#loan-title').focus({ preventScroll: true })
  }
  ticket.scrollTop = 0
}
for (const item of cards) item.querySelector('button').addEventListener('click', () => openCard(item))
find('[data-draw]').addEventListener('click', draw)
find('[data-another]').addEventListener('click', draw)
find('[data-print]').addEventListener('click', async ({ currentTarget: button }) => {
  const item = current
  const output = find('.print-result')
  button.disabled = true
  output.textContent = '正在裁纸…'
  try {
    const { printBookmark } = await import('./book-print.js')
    await printBookmark({
      title: nameOf(item), href: item.querySelector('a').pathname, series: seriesOf(item),
      number: String(cards.indexOf(item) + 1).padStart(3, '0'), ...item.dataset
    })
    if (item === current) output.textContent = '纸书签已生成，请查看下载。'
  } catch {
    if (item === current) output.textContent = '还没能印好书签，请再试一次。'
  } finally { button.disabled = false }
})
find('.lost-leaf').addEventListener('click', () => find('#found-leaf').showModal())

choose(location.hash)
updateShelf()
filterBooks()
root.classList.add('ready')
