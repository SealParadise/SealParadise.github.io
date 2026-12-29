(() => {
  // Request each optional control and its styles only on the first use.
  const styles = new Map()
  function style(name) {
    if (!styles.has(name)) styles.set(name, new Promise((resolve, reject) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = '/assets/' + name + '.css'
      link.onload = resolve
      link.onerror = () => {
        link.remove()
        styles.delete(name)
        reject(Error('样式加载失败'))
      }
      document.head.append(link)
    }))
    return styles.get(name)
  }

  const pdf = document.querySelector('[data-preview]')
  const viewer = document.querySelector('#viewer')
  pdf?.addEventListener('click', () => {
    const opening = viewer.hidden
    if (opening && !viewer.firstElementChild) {
      const frame = document.createElement('iframe')
      frame.title = document.querySelector('.pdf-header h2').textContent
      frame.src = pdf.dataset.preview
      viewer.append(frame)
    }
    viewer.hidden = !opening
    pdf.setAttribute('aria-expanded', String(opening))
    pdf.querySelector('span').textContent = opening ? '收起预览' : '预览 PDF'
  })

  const triggers = [...document.querySelectorAll('.mark-page')]
  const canonical = document.querySelector('link[rel="canonical"]').href
  const path = new URL(canonical).pathname
  const markKey = 'seal.library.' + path
  function reflectMark() {
    let saved = false
    try { saved = !!localStorage.getItem(markKey) } catch { /* The editor explains blocked storage. */ }
    for (const button of triggers) {
      button.classList.toggle('saved', saved)
      button.querySelector('span').textContent = saved ? '看书签' : '夹书签'
      button.title = saved ? '回到上次读到的地方，或修改书签' : '在奚书馆夹书签'
    }
  }
  let opening = false, readingLine = 105
  for (const button of triggers) {
    button.addEventListener('click', async () => {
      if (opening) return
      opening = true
      button.setAttribute('aria-busy', 'true')
      try {
        const [{ editMark }] = await Promise.all([import('./bookmark.js'), style('bookmark')])
        editMark({ path, pdf, button, reflectMark, readingLine })
      } catch {
        button.querySelector('span').textContent = '请重试'
        button.title = '暂时打不开书签，检查网络后再试一次'
      } finally {
        opening = false
        button.removeAttribute('aria-busy')
      }
    })
  }
  reflectMark()
  window.addEventListener('pageshow', e => { if (e.persisted) reflectMark() })
  window.addEventListener('storage', e => { if (e.key === null || e.key === markKey) reflectMark() })

  const copy = document.querySelector('[data-link]')
  let timer
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(canonical)
      const label = copy.querySelector('span')
      label.setAttribute('aria-live', 'polite')
      label.textContent = '链接已复制'
      clearTimeout(timer)
      timer = setTimeout(() => label.textContent = '复制链接', 2200)
    } catch {
      window.prompt('复制文章链接', canonical)
    }
  })

  const box = document.querySelector('.lightbox')
  if (box) {
    const large = box.querySelector('img')
    const body = document.querySelector('.prose')
    const photos = [...body.querySelectorAll('img:not(.inline-image)')].filter(img => !img.closest('a, button'))
    for (const img of photos) {
      img.tabIndex = 0
      img.setAttribute('role', 'button')
      img.setAttribute('aria-label', '放大查看 ' + img.alt)
      img.setAttribute('aria-haspopup', 'dialog')
    }
    let show, loading, selected
    function open(img) {
      selected = img
      // The first image is visible even while the zoom controls are in flight.
      if (show) show(img)
      else {
        large.src = img.currentSrc || img.src
        large.alt = img.alt
        loading ??= Promise.all([import('./loupe.js'), style('loupe')]).then(([{ setup }]) => {
          show = setup(box, photos)
          if (box.open) show(selected)
        }).catch(() => { loading = null })
      }
      box.showModal()
    }
    body.addEventListener('click', e => {
      if (e.target.matches('img[role="button"]')) open(e.target)
    })
    body.addEventListener('keydown', event => {
      if (event.target.matches('img[role="button"]') && ['Enter', ' '].includes(event.key)) {
        event.preventDefault()
        open(event.target)
      }
    })
    large.addEventListener('click', () => { if (!show) box.close() })
    box.addEventListener('close', () => {
      if (!box.open) large.removeAttribute('src')
    })
  }

  // Let readers jump between sections without scrolling back up through a long report.
  const chapters = document.querySelector('#chapters')
  if (chapters) {
    for (const button of document.querySelectorAll('.book-lamp')) {
      button.addEventListener('click', async () => {
        if (opening) return
        opening = true
        button.setAttribute('aria-busy', 'true')
        try {
          const [{ light }] = await Promise.all([import('./lamp.js'), style('lamp')])
          button.querySelector('span').textContent = '书灯'
          const source = button.closest('dialog')
          if (document.querySelector('dialog[open]') === source) light(source)
        } catch {
          button.querySelector('span').textContent = '请重试'
        } finally {
          opening = false
          button.removeAttribute('aria-busy')
        }
      })
    }
    const note = chapters.querySelector('.chapter-note')
    let outline
    for (const trigger of document.querySelectorAll('[data-chapters]')) {
      trigger.addEventListener('click', async () => {
        chapters.showModal()
        if (!outline) note.textContent = '正在整理小节…'
        try {
          outline ??= Promise.all([import('./outline.js'), style('outline')])
            .then(([{ setup }]) => setup(chapters, canonical))
          const show = await outline
          if (chapters.open) show(readingLine)
        } catch {
          outline = null
          // The static chapter list still works if a request fails.
          const links = document.querySelector('.desktop-toc .toc').cloneNode(true)
          chapters.querySelector('.toc').replaceWith(links)
          note.textContent = '暂时只显示主要章节，稍后再打开试试。'
        }
      })
    }
    chapters.addEventListener('click', event => {
      if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) chapters.close()
    })
  }

  const progress = document.querySelector('#progress')
  const article = document.querySelector('.reader')
  const sidebar = document.querySelector('.desktop-toc')
  const contents = [...document.querySelectorAll('.desktop-toc a')]
  const headings = contents.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))))
  let current = -1, end = 0, starts = []
  function reveal(panel, item) {
    if (!item || panel.scrollHeight <= panel.clientHeight) return
    const bounds = panel.getBoundingClientRect()
    const row = item.getBoundingClientRect()
    if (row.top < bounds.top || row.bottom > bounds.bottom) {
      panel.scrollTop += (row.top + row.bottom - bounds.top - bounds.bottom) / 2
    }
  }
  const series = document.querySelector('.course-list')
  function showLesson() {
    if (series?.open) reveal(series.querySelector('nav'), series.querySelector('[aria-current]'))
  }
  function position() {
    const y = window.scrollY
    const ratio = end > 0 ? Math.min(1, Math.max(0, y / end)) : 0
    progress.style.transform = 'scaleX(' + ratio + ')'
    if (!contents.length) return
    const index = starts.findLastIndex(start => start <= y + readingLine)
    if (index !== current) {
      contents[current]?.removeAttribute('aria-current')
      contents[index]?.setAttribute('aria-current', 'location')
      reveal(sidebar, contents[index])
      current = index
    }
  }
  // The footer, recommendations and next post aren't part of the reading.
  // Only measure headings when the page reflows, never on every scroll.
  function measure() {
    // Stay just below the anchor offset, even with two adjacent headings.
    if (chapters) readingLine = document.querySelector('.site-header').offsetHeight + 32
    end = article.getBoundingClientRect().bottom + window.scrollY - window.innerHeight
    starts = headings.map(h => h.getBoundingClientRect().top + window.scrollY)
    position()
  }
  // Initial ResizeObserver notifications arrive after layout. Reading rects
  // in this deferred script would otherwise block the first paint.
  if ('ResizeObserver' in window) {
    new ResizeObserver(measure).observe(article)
    if (series) new ResizeObserver(showLesson).observe(series.querySelector('nav'))
  } else {
    measure()
    showLesson()
    series?.addEventListener('toggle', showLesson)
    window.addEventListener('load', measure)
  }
  window.addEventListener('scroll', position, { passive: true })
  window.addEventListener('resize', measure)
})()
