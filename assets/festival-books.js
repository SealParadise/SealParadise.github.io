// Four old stamps also appear in the solar year. A stamp keeps a single
// button, listener, image and collection key, whichever book is open.
export function stampBooks(root, onChange) {
  const buttons = [...root.querySelectorAll('[data-book]')]
  const pages = new Map([...root.querySelectorAll('[data-volume]')].map(n => [n.dataset.volume, n]))
  const catalog = new Map([...root.querySelectorAll('[data-festival], [data-holiday]')]
    .map(b => [b.dataset.festival || b.dataset.holiday, b]))
  const contents = new Map([...pages].map(([id, page]) =>
    [id, page.dataset.order?.split(' ').map(key => catalog.get(key)) || [...page.children]]))
  let current = buttons[0].dataset.book

  function select(id) {
    if (!pages.has(id) || id === current) return
    const page = pages.get(id)
    const ordered = contents.get(id)
    if (ordered.length !== page.children.length) page.replaceChildren(...ordered)
    current = id
    for (const [key, page] of pages) page.hidden = key !== id
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.book === id))
  }

  function count(isCollected) {
    for (const b of buttons) {
      const page = pages.get(b.dataset.book)
      const items = contents.get(b.dataset.book)
      const n = items.filter(isCollected).length
      const progress = n + ' / ' + items.length
      b.querySelector('span').textContent = progress
      b.setAttribute('aria-label', page.dataset.name + ' ' + progress + ' 枚已收藏')
    }
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      select(button.dataset.book)
      onChange(current)
    })
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      event.preventDefault()
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const other = buttons[(index + buttons.length + delta) % buttons.length]
      other.focus()
      other.click()
    })
  })
  return { select, count, pages, get current() { return current } }
}
