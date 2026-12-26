(() => {
  const root = document.documentElement
  const one = selector => document.querySelector(selector)
  const all = selector => document.querySelectorAll(selector)
  const menu = one('#menu')
  const nav = one('#navigation')
  const theme = one('#theme')
  const top = one('.to-top')
  const search = one('#search')
  const input = search.querySelector('input')
  const info = search.querySelector('.search-info')
  const results = search.querySelector('.results')
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) one('.search-button kbd').textContent = 'Ctrl K'
  let articles
  let selected = 0

  function remember(key, value) {
    root.dataset[key] = value
    try { localStorage.setItem('seal.' + key, value) } catch { /* Private browsing */ }
  }

  function reflectTheme() {
    const dark = root.dataset.theme === 'dark'
    theme.title = dark ? '切换浅色模式' : '切换深色模式'
    theme.setAttribute('aria-label', theme.title)
    one('meta[name="theme-color"]').content = dark ? '#162738' : '#ffffff'
  }

  function reflectView() {
    all('button[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === root.dataset.view)))
  }

  reflectTheme()
  reflectView()
  theme.addEventListener('click', () => {
    remember('theme', root.dataset.theme === 'dark' ? 'light' : 'dark')
    reflectTheme()
  })
  for (const button of all('button[data-view]')) {
    button.addEventListener('click', () => {
      remember('view', button.dataset.view)
      reflectView()
    })
  }

  function toggleMenu(open) {
    nav.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', String(open))
    if (open) nav.querySelector('a').focus()
    menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航')
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')))
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && nav.classList.contains('open')) toggleMenu(false)
  })
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.site-header')) toggleMenu(false)
  })
  window.matchMedia('(max-width: 730px)').addEventListener('change', () => toggleMenu(false))

  function updateTop() { top.hidden = window.scrollY < 560 }
  window.addEventListener('scroll', updateTop, { passive: true })
  updateTop()

  // Fetch the search index only when it is needed.
  async function loadArticles() {
    const response = await fetch('/search.xml')
    if (!response.ok) throw Error('Search index unavailable')
    const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
    if (xml.querySelector('parsererror')) throw Error('Invalid index')
    return Array.from(xml.querySelectorAll('entry'), node => {
      const value = name => node.querySelector(name).textContent
      const tags = Array.from(node.querySelectorAll('tag'), tag => tag.textContent)
      const title = value('title'), summary = value('summary'), text = value('content')
      const day = value('date'), category = value('category')
      const keys = [title, category + ' ' + tags.join(' '), summary, text, day].map(v => v.toLowerCase())
      return { title, summary, text, day, category, keys, url: value('url') }
    })
  }

  function element(name, value) {
    const node = document.createElement(name)
    node.textContent = value
    return node
  }

  function highlight(name, text, words) {
    const el = element(name, '')
    const lower = text.toLowerCase()
    let i = 0
    while (i < text.length) {
      let next = text.length, length = 0
      for (const word of words) {
        const at = lower.indexOf(word, i)
        if (at >= 0 && at < next) { next = at; length = word.length }
      }
      el.append(text.slice(i, next))
      if (!length) break
      el.append(element('mark', text.slice(next, next + length)))
      i = next + length
    }
    return el
  }

  function select(index) {
    const items = results.children
    if (!items.length) return
    items[selected]?.removeAttribute('data-highlight')
    selected = (index + items.length) % items.length
    items[selected].setAttribute('data-highlight', '')
    items[selected].scrollIntoView({block: 'nearest', behavior: 'instant'})
  }

  function showResults() {
    if (!articles) return
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    const list = words.length ? articles.map(article => {
      const fields = words.map(word => article.keys.findIndex(key => key.includes(word)))
      return {article, score: fields.includes(-1) ? -1 : fields.reduce((n, field) => n + field, 0)}
    }).filter(row => row.score >= 0).sort((a, b) => a.score - b.score).map(row => row.article)
      : articles.slice(0, 6)
    info.textContent = !words.length ? '最新文章' : list.length
      ? `找到 ${list.length} 篇文章` : '没有找到相关文章，试试其他关键词。'
    const fragment = document.createDocumentFragment()
    for (const article of list) {
      const link = document.createElement('a')
      link.href = article.url
      link.append(highlight('strong', article.title, words))
      link.append(element('small', article.day + '  ·  ' + article.category))
      let snippet = article.summary
      const word = words.find(w => article.keys[3].includes(w))
      if (word && !article.keys.slice(0, 3).some(key => key.includes(word))) {
        const start = Math.max(0, article.keys[3].indexOf(word) - 22)
        snippet = (start ? '…' : '') + article.text.slice(start, start + 76) + (start + 76 < article.text.length ? '…' : '')
      }
      if (words.length) link.append(highlight('p', snippet, words))
      fragment.append(link)
    }
    results.replaceChildren(fragment)
    results.scrollTop = 0
    select(0)
  }

  async function openSearch() {
    toggleMenu(false)
    if (!search.open) search.showModal()
    input.focus()
    input.select()
    if (!articles) {
      info.textContent = '正在读取文章索引…'
      try {
        articles = await loadArticles()
      } catch {
        info.textContent = '暂时无法读取文章索引，请稍后再试。'
        const fallback = element('a', '查看文章归档')
        fallback.href = '/archives/'
        results.replaceChildren(fallback)
        return
      }
    }
    showResults()
  }

  all('[data-search]').forEach(b => b.addEventListener('click', openSearch))
  input.addEventListener('input', showResults)
  input.addEventListener('keydown', event => {
    if (event.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      select(selected + (event.key === 'ArrowDown' ? 1 : -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      results.children[selected]?.click()
    }
  })
  for (const dialog of all('dialog')) {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close()
    })
  }
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.defaultPrevented) return
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false)
      menu.focus()
    }
    if (one('dialog[open]')) return
    if (((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')
        || (event.key === '/' && !event.target.closest('input,textarea,[contenteditable]'))) {
      event.preventDefault()
      openSearch()
    }
  })
  if (location.hash === '#searchModal') openSearch()
})()
