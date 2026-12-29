(() => {
  const root = document.documentElement
  if (root.hasAttribute('data-trip')) {
    import('./itinerary.js').then(({ showTicket }) => showTicket())
      .catch(() => { delete root.dataset.trip })
  }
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
  let searching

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
  // Initially hidden. Reading scrollY here forces layout before first paint.
  window.addEventListener('pageshow', event => { if (event.persisted) updateTop() })

  // The input is usable immediately. Fetch the index and its UI together
  // on the first search, keeping both off the ordinary reading path.
  async function openSearch() {
    toggleMenu(false)
    if (!search.open) search.showModal()
    input.focus()
    input.select()
    if (!searching) info.textContent = '正在读取文章索引…'
    try {
      searching ??= Promise.all([
        import('./search.js'),
        fetch('/search.xml').then(response => {
          if (!response.ok) throw Error('无法读取文章索引')
          return response.text()
        })
      ]).then(([{ setup }, text]) => setup(search, text))
      const show = await searching
      show()
    } catch {
      searching = null
      info.textContent = '暂时无法读取文章索引，请稍后再试。'
      const fallback = document.createElement('a')
      fallback.textContent = '查看文章归档'
      fallback.href = '/archives/'
      results.replaceChildren(fallback)
    }
  }

  all('[data-search]').forEach(b => b.addEventListener('click', openSearch))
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
