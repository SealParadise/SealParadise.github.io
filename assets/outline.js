// The headings are already in the page. Build the detailed index on the
// first visit to the outline instead of shipping a third list of links.
export function setup(dialog, canonical) {
  const nav = dialog.querySelector('.toc')
  const status = dialog.querySelector('.chapter-note')
  const filter = document.createElement('label')
  filter.className = 'chapter-filter'
  filter.innerHTML = `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#search"></use></svg>
    <input type="search" autocomplete="off" maxlength="100" aria-label="查找小节标题" placeholder="查找小节标题">
    <span></span>`
  const input = filter.querySelector('input')
  const total = filter.querySelector('span')
  const headings = [...document.querySelectorAll('.prose :is(h2, h3, h4, h5, h6)[id]')]
    .filter(h => h.textContent.trim())
  const rows = headings.map(heading => {
    const row = document.createElement('div')
    const level = Number(heading.getAttribute('aria-level') || heading.tagName[1])
    row.className = 'chapter-row'
    row.dataset.depth = Math.min(level, 5)
    row.innerHTML = `<a></a><button type="button" class="icon-button" title="复制本节链接">
      <svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#link"></use></svg></button>`
    const link = row.querySelector('a')
    const button = row.querySelector('button')
    link.textContent = heading.textContent.replace(/\s+/g, ' ').trim()
    link.href = '#' + encodeURIComponent(heading.id)
    button.setAttribute('aria-label', '复制小节链接，' + link.textContent)
    button.addEventListener('click', () => copy(button, canonical + link.hash))
    return { row, link, title: link.textContent.toLowerCase() }
  })
  nav.setAttribute('aria-label', '全部小节')
  nav.replaceChildren(...rows.map(item => item.row))
  nav.before(filter)

  let visible = rows, current, copied, timer
  function hint() {
    clearTimeout(timer)
    copied?.removeAttribute('data-copied')
    copied?.querySelector('use').setAttribute('href', '/assets/icons.svg#link')
    copied = null
    status.textContent = visible.length ? '点标题跳转，点右侧图标复制小节链接。' : '没有找到这一节，换个词试试。'
  }
  async function copy(button, url) {
    hint()
    try {
      await navigator.clipboard.writeText(url)
      if (!dialog.open || button.parentElement.hidden) return
      copied = button
      button.dataset.copied = ''
      button.querySelector('use').setAttribute('href', '/assets/icons.svg#check')
      status.textContent = '小节链接已复制，打开就能读到这里。'
      timer = setTimeout(hint, 2400)
    } catch {
      if (!dialog.open) return
      const address = document.createElement('input')
      address.readOnly = true
      address.value = url
      address.setAttribute('aria-label', '手动复制小节链接')
      status.replaceChildren('请手动复制 ', address)
      address.focus()
      address.select()
    }
  }

  function search() {
    const terms = input.value.trim().toLowerCase().split(/\s+/)
    visible = rows.filter(item => {
      item.row.hidden = !terms.every(term => item.title.includes(term))
      return !item.row.hidden
    })
    total.textContent = (terms[0] ? visible.length + ' / ' : '') + rows.length + ' 节'
    nav.scrollTop = 0
    hint()
  }
  input.addEventListener('input', search)
  dialog.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    if (event.target === input && event.key === 'Enter') {
      event.preventDefault()
      visible[0]?.link.click()
    } else if (['ArrowUp', 'ArrowDown'].includes(event.key) &&
               (event.target === input || nav.contains(event.target))) {
      event.preventDefault()
      const i = visible.findIndex(item => item.row.contains(event.target))
      const next = event.key === 'ArrowUp' ? i - 1 : i + 1
      if (next < 0) input.focus()
      else if (visible[next]) visible[next].link.focus()
    }
  })
  dialog.addEventListener('close', hint)

  return readingLine => {
    const i = headings.findLastIndex(h => h.getBoundingClientRect().top <= readingLine)
    current?.removeAttribute('aria-current')
    current = rows[i]?.link
    current?.setAttribute('aria-current', 'location')
    input.value = ''
    search()
    current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }
}
