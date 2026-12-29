import { nextDates, solarTerms, solarDates, printYears, calendarYear } from './festival-calendar.js'
import { stampBooks } from './festival-books.js'

export function setup(dialog) {
  const waiting = dialog.querySelector('.festival-wait')
  const find = selector => dialog.querySelector(selector)
  const game = find('.festival-game')
  const album = find('.festival-album')
  const controls = find('.festival-controls')
  const prize = find('.festival-prize')
  const note = find('.festival-line')
  const save = find('.save-album')
  const saveAll = find('.save-all')
  const saveYear = find('.save-year')
  const saveSixty = find('.save-sixty')
  const printYear = find('.print-year')
  const turn = find('.turn-stamps')
  const albumButton = find('.open-album')
  const books = stampBooks(album, id => {
    address(id === 'coast' ? '' : id)
    collection()
  })
  const records = [...album.querySelectorAll('[data-festival]')].map(button => ({
    ...button.dataset, id: button.dataset.festival, name: button.querySelector('.stamp-name').textContent,
    book: button.closest('[data-volume]').dataset.volume,
    picture: button.querySelector('img'), button
  }))
  const catalog = new Map(records.map(item => [item.id, item]))
  const originals = records.filter(item => item.book !== 'terms')
  const terms = solarTerms.map(id => catalog.get(id))
  const termPage = books.pages.get('terms')
  const verse = termPage.dataset.line
  const letters = [...verse.replace(/[，。]/g, '')]
  for (const [i, item] of terms.entries()) item.button.querySelector('.stamp-edge').dataset.letter = letters[i]
  const earned = new Set()
  const storagePrefix = 'seal.festival.'
  const attempts = new Map()
  let current
  let dispose
  let request = 0
  let addressTimer
  let lastAddress = -Infinity

  function chooseYear() {
    if (printYear.length) return
    for (const y of printYears) printYear.add(new Option(y + ' 年', y))
    printYear.value = calendarYear()
  }

  function collection() {
    const next = nextDates()
    const isTerms = books.current === 'terms'
    const back = isTerms && termPage.classList.contains('reverse')
    for (const { id, name, button } of records) {
      try {
        if (localStorage.getItem(storagePrefix + id) === '1') earned.add(id)
      } catch { /* This visit still has an album. */ }
      button.classList.toggle('collected', earned.has(id))
      const date = next.get(id) || ''
      const label = button.querySelector('.stamp-date')
      label.textContent = date === '今天' ? date : date.slice(5).replace('-', '.')
      button.classList.toggle('today', date === '今天')
      button.title = date ? name + ' · ' + date : name
      const secret = back && earned.has(id) && solarTerms.includes(id)
        ? '，背面是「' + letters[solarTerms.indexOf(id)] + '」' : ''
      button.setAttribute('aria-label', name + ' ' + label.textContent + secret +
        (earned.has(id) ? '，已收藏，重新体验' : '，打开漂流瓶'))
    }
    books.count(b => earned.has(b.dataset.festival))
    const n = terms.filter(t => earned.has(t.id)).length
    albumButton.querySelector('b').textContent = isTerms ? '节气邮册' : '节日邮册'
    albumButton.querySelector('span').textContent = isTerms ? n + ' / 24' : earned.size + ' / ' + records.length
    progress(n, back)
  }

  function progress(n, back) {
    const page = books.pages.get(books.current)
    const isTerms = page === termPage
    const full = page.querySelectorAll('.collected').length === page.children.length
    const total = earned.size + ' / ' + records.length
    turn.hidden = !isTerms
    turn.setAttribute('aria-pressed', String(back))
    turn.querySelector('span').textContent = back ? '翻回邮票正面' : '翻看邮票背面'
    let status = full ? page.dataset.name + '已集齐' : '集齐本册就能保存整版邮票'
    if (isTerms) {
      if (full) chooseYear()
      status = full ? '节气年历已解锁' : '再集 ' + (24 - n) + ' 枚节气票就能保存年历'
      if (back && !full) status = '每收一枚，就能读到一个字'
    } else if (books.current === 'seasons' && n === terms.length) {
      status = '可到「二十四节气」保存年历'
    }
    find('.album-status').textContent = back && full ? verse : '总收藏 ' + total + ' · ' + status
    find('.album-downloads').hidden = !full
    save.hidden = isTerms || !full
    saveAll.hidden = isTerms || !originals.every(item => earned.has(item.id))
    printYear.hidden = saveYear.hidden = !isTerms || !full
    saveSixty.hidden = earned.size !== records.length
  }

  turn.addEventListener('click', () => {
    termPage.classList.toggle('reverse')
    collection()
  })

  // WebKit limits history writes. When a key is held down, always keep the
  // latest destination without interrupting the story or the focus change.
  function address(id = null) {
    clearTimeout(addressTimer)
    const delay = lastAddress + 125 - performance.now()
    if (delay > 0) {
      addressTimer = setTimeout(() => address(id), delay)
      return
    }
    const url = new URL(location.href)
    if (url.searchParams.get('festival') === id) return
    if (id === null) url.searchParams.delete('festival')
    else url.searchParams.set('festival', id)
    history.replaceState(history.state, '', url)
    lastAddress = performance.now()
  }

  function show(book, id = '') {
    request++
    dispose?.()
    dispose = null
    album.hidden = !book
    game.hidden = book
    const title = book ? 'album-title' : 'festival-title'
    dialog.setAttribute('aria-labelledby', title)
    address(id)
    waiting.hidden = true
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    find('#' + title).focus({ preventScroll: true })
  }

  function openAlbum(id) {
    books.select(id)
    collection()
    show(true, id === 'coast' ? '' : id)
  }

  function win(item) {
    earned.add(item.id)
    try { localStorage.setItem(storagePrefix + item.id, '1') } catch { /* Storage is optional. */ }
    collection()
    note.textContent = item.note
    const souvenir = item.picture.cloneNode()
    souvenir.loading = 'eager'
    souvenir.alt = '已收藏' + item.name + '纪念邮票，打开'
    albumButton.prepend(souvenir)
    const focus = game.contains(document.activeElement) && !find('.festival-nav').contains(document.activeElement)
    controls.hidden = true
    prize.hidden = false
    find('.use-stamp').href = '/postcards/?festival=' + item.id
    if (focus || document.activeElement === document.body) find('.use-stamp').focus({ preventScroll: true })
  }

  async function openStory(item, volume = solarTerms.includes(item.id) ? 'terms' : item.book) {
    current = item
    books.select(volume)
    albumButton.querySelector('img')?.remove()
    find('#festival-title').textContent = item.title
    find('.festival-date').textContent = item.name
    note.textContent = item.hint
    controls.hidden = false
    controls.replaceChildren()
    prize.hidden = true
    if (!dialog.open || !waiting.hidden) collection()
    show(false, item.id)
    const stage = find('.festival-stage')
    stage.replaceChildren()
    stage.setAttribute('aria-busy', 'true')
    const version = request
    // Ordinary visits never download the stage illustrations or game code.
    try {
      const { play, prepare } = await import('./festival-stage.js')
      const attempt = attempts.get(item.id) || 0
      const story = await prepare(item.book, item.id, attempt)
      if (request !== version || !dialog.open) return
      attempts.set(item.id, attempt + 1)
      dispose = play(game, item, story, () => win(item))
    } catch (error) {
      if (version !== request) return
      console.error(error)
      note.textContent = '海风把瓶子吹远了，请刷新页面再试一次。'
    } finally {
      if (version === request) stage.removeAttribute('aria-busy')
    }
  }

  albumButton.addEventListener('click', () => openAlbum(books.current))
  for (const item of records) item.button.addEventListener('click', () => openStory(item, books.current))
  find('.play-again').addEventListener('click', () => openStory(current, books.current))
  for (const button of dialog.querySelectorAll('[data-step]')) button.addEventListener('click', () => {
    const seasonal = books.current === 'terms'
    const route = seasonal ? terms : originals
    const next = route[(route.indexOf(current) + Number(button.dataset.step) + route.length) % route.length]
    openStory(next, seasonal ? 'terms' : next.book)
  })
  dialog.addEventListener('close', () => {
    // A queued close event can arrive after the reader opens another bottle.
    if (dialog.open) return
    request++
    dispose?.()
    dispose = null
    address()
  })

  async function download({ currentTarget: button }) {
    button.disabled = true
    const id = books.current
    const all = button === saveAll || button === saveSixty
    const sixty = button === saveSixty
    const year = Number(printYear.value)
    const book = all ? {
      volume: 'all', name: sixty ? '六十枚珍藏' : '四季珍藏',
      line: sixty ? verse : '谢谢你，陪我看过四十次海。',
      volumes: [...books.pages.values()].filter(page => page !== termPage).map(page => page.dataset)
    } : books.pages.get(id).dataset
    const report = text => {
      if (books.current === id) find('.album-status').textContent = text
    }
    try {
      if (button === saveYear) {
        const { saveCalendar } = await import('./festival-year.js')
        await saveCalendar(terms, verse, year, solarDates(year))
        report(year + ' 年节气年历已生成，请查看下载。')
      } else {
        const { saveAlbum } = await import('./festival-album.js')
        const items = all ? (sixty ? records : originals) : records.filter(item => item.book === id)
        await saveAlbum(items, book)
        report('《' + book.name + '》已生成，请查看下载。')
      }
    } catch {
      report('暂时没能存下邮册，请再试一次。')
    } finally { button.disabled = false }
  }
  for (const button of [save, saveAll, saveYear, saveSixty]) button.addEventListener('click', download)

  window.addEventListener('storage', event => {
    if (event.key === null) earned.clear()
    else if (!event.key.startsWith(storagePrefix)) return
    else if (event.newValue !== '1') earned.delete(event.key.slice(storagePrefix.length))
    if (dialog.open) collection()
  })

  return {
    open(id) {
      if (catalog.has(id)) openStory(catalog.get(id))
      else openAlbum(id || 'coast')
    },
    refresh() { if (dialog.open && waiting.hidden) collection() }
  }
}
