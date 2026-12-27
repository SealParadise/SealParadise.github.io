// Both the coast and the post office show the same four books. Switching
// pages never moves the original stamp image out of the document.
export function stampBooks(root, onChange) {
  const buttons = [...root.querySelectorAll('[data-book]')]
  const pages = new Map([...root.querySelectorAll('[data-volume]')].map(n => [n.dataset.volume, n]))
  let current = buttons[0].dataset.book

  function select(id) {
    if (!pages.has(id)) return
    current = id
    for (const [key, page] of pages) page.hidden = key !== id
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.book === id))
  }

  function count(isCollected) {
    for (const b of buttons) {
      const page = pages.get(b.dataset.book)
      const items = [...page.children]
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
