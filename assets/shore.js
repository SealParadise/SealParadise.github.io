import { festivalsOn, untilMidnight } from './festival-calendar.js'

const tide = document.querySelector('.festive-tide')
const dialog = document.querySelector('#festivals')
const waiting = dialog.querySelector('.festival-wait')
const retry = waiting.querySelector('a')
const progress = waiting.querySelector('p')
const original = progress.textContent
const books = JSON.parse(dialog.dataset.books)
const catalog = new Map()
for (const [book, names] of Object.entries(books)) {
  for (const [id, name] of Object.entries(names)) {
    catalog.set(id, { id, name, book, src: '/assets/art/festivals/' + id + '.svg' })
  }
}
let tick, loading, festival, request = 0
const styles = new Map()

function stylesheet(name) {
  if (!styles.has(name)) styles.set(name, new Promise((resolve, reject) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = '/assets/' + name + '.css'
    link.onload = resolve
    link.onerror = () => {
      link.remove()
      styles.delete(name)
      reject(Error('样式还没送到'))
    }
    document.head.append(link)
  }))
  return styles.get(name)
}

async function panel() {
  const response = await fetch('/assets/festival-panel.html')
  if (!response.ok) throw Error('邮册暂时无法打开')
  const template = document.createElement('template')
  template.innerHTML = await response.text()
  if (!template.content.querySelector('.festival-album')) throw Error('找不到邮册')
  return template.content
}

async function load() {
  const [content, { setup }] = await Promise.all([
    panel(), import('./festival.js'), stylesheet('festival'), stylesheet('festival-books')
  ])
  waiting.after(content)
  return setup(dialog)
}

// Show a dismissible shell immediately. Escape during a slow connection must
// not reopen a dialog or steal focus when the download finally completes.
async function open(id) {
  if (festival) return festival.open(id)
  const version = ++request
  waiting.dataset.page = catalog.has(id) ? 'game' : id === 'terms' ? 'terms' : 'album'
  progress.textContent = original
  retry.hidden = true
  const target = new URL(location.href)
  target.searchParams.set('festival', id)
  retry.href = target.pathname + target.search
  if (!dialog.open) dialog.showModal()
  try {
    loading ??= load().catch(error => { loading = null; throw error })
    festival = await loading
    if (dialog.open && request === version) festival.open(id)
  } catch {
    if (!dialog.open || request !== version) return
    progress.textContent = '海风把瓶子吹远了。'
    retry.hidden = false
  }
}

function bottle(item, index) {
  const button = document.createElement('button')
  const ribbon = { tree: '#27844f', dragon: '#07887e', qixi: '#da437e', moon: '#7950b5' }
  const colour = { seasons: '#0a8676', letters: '#b63765', wonders: '#7452c0', terms: '#217b5a' }
  const bow = index === 1 ? '#ef7c25' : ribbon[item.id] || colour[item.book] || '#e94b40'
  button.className = 'shore-bottle'
  button.type = 'button'
  button.dataset.label = item.name + '漂流瓶'
  button.setAttribute('aria-label', '捡起' + button.dataset.label)
  button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 90 84" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="45" cy="69" rx="39" ry="7" fill="#12659466" stroke="#b2f8ff" stroke-width="1.6"/>
    <g class="glass-vessel">
      <path d="M36 15L35 3Q45 -1 55 3L54 15Z" fill="#d78c45" stroke="#844931" stroke-width="2"/>
      <path d="M34 17V11H56V17H53V25C73 33 74 68 58 72Q45 76 32 72C15 68 16 33 37 25V17Z" fill="#83deed" stroke="#103e5c" stroke-width="2.6"/>
      <path d="M41 25Q14 49 32 68Q47 76 60 66Q70 42 50 26V17H41Z" fill="#dcfcff"/>
      <path d="M29 50Q27 41 33 37M39 14H51" stroke="white" stroke-width="3" fill="none"/>
      <image href="${item.src}" x="29" y="36" width="32" height="28"/>
      <path d="M36 22H54M40 22Q20 7 26 22Q28 30 40 22Q30 23 30 36M40 22Q52 18 51 28Q48 34 40 22" stroke="${bow}" stroke-width="4" fill="none"/>
      <circle cx="40" cy="22" r="3.7" fill="#ffe073"/>
    </g>
    <path d="M10 68Q20 73 30 69T50 69T70 69M25 78Q36 74 47 78T67 77" stroke="white" stroke-width="2.5" fill="none"/>
    <path d="M17 15Q18 23 25 24Q18 25 17 33Q16 25 9 24Q16 23 17 15M77 32Q78 39 84 40Q78 41 77 48Q76 41 70 40Q76 39 77 32" fill="#ffdf69" stroke="#fffadd"/>
  </svg>`
  button.addEventListener('click', () => open(item.id))
  return button
}

function ornament(id, i) {
  const item = catalog.get(id)
  if (item.book !== 'coast' && i % 2 === 0) {
    // Reuse the small motif in today's stamp without loading the scene.
    const src = item.src
    return `<path d="M0 0V9" stroke="#efbd68" stroke-width="2"/><use href="${src}#charm" transform="translate(0 14) scale(.26)"/>`
  }
  const star = '<path d="M0 0L3 7L11 8L5 14L6 22L0 18L-7 22L-6 14L-11 8L-3 7Z" fill="#ffd762" stroke="#fff2b9"/>'
  if (id === 'spring' || id === 'lantern') {
    const color = id === 'lantern' && i % 2 ? '#f78734' : '#dd4131'
    return `<path d="M0 0V32" stroke="#eda945" stroke-width="3"/><ellipse cy="14" rx="11" ry="12" fill="${color}"/><ellipse cy="14" rx="6" ry="12" fill="#ffc45080"/><path d="M-6 3H6M-6 25H6" stroke="#ffe38c" stroke-width="3"/>`
  }
  if (id === 'christmas') {
    const color = ['#ff514e', '#ffcc60', '#f4fff7'][i % 3]
    return `<path d="M0 0V7" stroke="#eeb649" stroke-width="4"/><circle cy="13" r="7" fill="${color}" stroke="#fff4c8"/><circle cx="-2" cy="11" r="2" fill="white"/>`
  }
  if (id === 'moon') return i % 2 ? star : '<path d="M4 0A11 11 0 1 0 10 17A11 11 0 0 1 4 0" fill="#ffed9a" stroke="#f3ac42"/>'
  if (id === 'qixi') return i % 2 ? star : '<path d="M0 20C-24 3 -4 -3 0 5C4 -3 24 3 0 20" fill="#ff718d" stroke="#fff9ec"/>'
  if (id === 'dragon') return '<path d="M-11 14L-4 0L6 3L11 17L0 23Z" fill="#299d71" stroke="#a6d35d"/><path d="M-9 9L8 13M-2 0L2 21" fill="none" stroke="#ffefab" stroke-width="2"/>'
  if (id === 'tree') return i % 2 ? '<path d="M0 0Q20 10 -3 24Q-18 6 0 0" fill="#68b580"/>' :
    '<path d="M0 5C11 -5 16 12 8 12C15 22 0 25 0 19C-7 28 -15 17 -9 12C-18 5 -4 -3 0 5" fill="#ff98ae" stroke="#fff2d0"/><circle cy="12" r="4" fill="#ffd467"/>'
  if (id === 'kids') return `<circle cy="11" r="10" fill="${['#ff9ed2','#7ff8f9','#fdc370'][i % 3]}" stroke="white" stroke-width="2"/><circle cx="-3" cy="7" r="3" fill="white"/>`
  if ((item.book !== 'coast' || id === 'newyear') && i % 2) return star
  const flags = id === 'national' ? ['#f4483f', '#ffcd4c'] : ['#ff7962', '#50bbad', '#8a76d9']
  return `<path d="M-10 0H10L0 19Z" fill="${flags[i % flags.length]}" stroke="#fff9dc"/>`
}

function trim(ids) {
  const art = document.createElement('div')
  art.className = 'fest-trim'
  art.setAttribute('aria-hidden', 'true')
  const winter = ids.includes('christmas')
  const lights = Array.from({ length: 7 }, (_, i) => {
    // Sample the same quadratic curve as the cord in the SVG below.
    const t = (i + 1) / 8
    const x = Math.round(-10 + 240*t - 14*t*t)
    const y = Math.round(2 + 110*t - 122*t*t)
    const charm = ornament(ids[i % ids.length], Math.floor(i / ids.length))
    return `<g transform="translate(${x} ${y}) rotate(${i*6-14})">${charm}</g>`
  })
  art.innerHTML = `<svg viewBox="0 0 218 66"><path d="M-10 2Q110 57 216 -10" stroke="${winter?'#155e52':'#efb65e'}" stroke-width="${winter?9:3}" fill="none"/>${lights.join('')}</svg>`
  return art
}

function refreshTide() {
  clearTimeout(tick)
  const today = festivalsOn()
  if (tide.dataset.day !== today.join(',')) {
    tide.dataset.day = today.join(',')
    tide.classList.toggle('triple', today.length === 3)
    tide.replaceChildren()
    tide.hidden = !today.length
    if (today.length) tide.append(trim(today), ...today.map((id, i) => bottle(catalog.get(id), i)))
  }
  festival?.refresh()
  tick = setTimeout(refreshTide, untilMidnight() + 100)
}


dialog.addEventListener('close', () => {
  if (dialog.open) return
  request++
  if (!waiting.hidden) {
    const url = new URL(location.href)
    if (url.searchParams.has('festival')) {
      url.searchParams.delete('festival')
      history.replaceState(history.state, '', url)
    }
  }
  refreshTide()
})
window.addEventListener('pageshow', event => { if (event.persisted) refreshTide() })
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshTide() })
document.querySelector('[data-open-album]').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return
  event.preventDefault()
  open('')
})
refreshTide()
const preview = new URLSearchParams(location.search).get('festival')
if (preview === '' || Object.hasOwn(books, preview) || catalog.has(preview)) open(preview)
