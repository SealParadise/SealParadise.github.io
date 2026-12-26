(() => {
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

  const copy = document.querySelector('.copy-link')
  let timer
  copy.addEventListener('click', async () => {
    const text = document.querySelector('link[rel="canonical"]').href
    try {
      await navigator.clipboard.writeText(text)
      const label = copy.querySelector('span')
      label.setAttribute('aria-live', 'polite')
      label.textContent = '链接已复制'
      clearTimeout(timer)
      timer = setTimeout(() => label.textContent = '复制链接', 2200)
    } catch {
      window.prompt('复制文章链接', text)
    }
  })

  const box = document.querySelector('.lightbox')
  const large = box.querySelector('img')
  function openImage(img) {
    large.src = img.currentSrc || img.src
    large.alt = img.alt
    box.showModal()
  }
  for (const img of document.querySelectorAll('.prose img:not(.inline-image)')) {
    if (img.closest('a')) continue
    img.tabIndex = 0
    img.setAttribute('role', 'button')
    img.setAttribute('aria-label', '放大查看 ' + img.alt)
    img.setAttribute('aria-haspopup', 'dialog')
    img.addEventListener('click', () => openImage(img))
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        openImage(img)
      }
    })
  }
  large.addEventListener('click', () => box.close())
  box.addEventListener('close', () => large.removeAttribute('src'))

  // Let readers jump between sections without scrolling back up through a long report.
  const chapters = document.querySelector('#chapters')
  if (chapters) {
    const links = [...chapters.querySelectorAll('a')]
    const sections = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    for (const trigger of document.querySelectorAll('[data-chapters]')) {
      trigger.addEventListener('click', () => {
        const active = sections.findLastIndex(h => h.getBoundingClientRect().top <= 145)
        for (const link of links) link.removeAttribute('aria-current')
        if (active >= 0) links[active].setAttribute('aria-current', 'location')
        chapters.showModal()
        links[Math.max(active, 0)].scrollIntoView({ block: 'center', behavior: 'instant' })
      })
    }
    chapters.addEventListener('click', event => {
      if (event.target.closest('a')) chapters.close()
    })
  }

  const progress = document.querySelector('#progress')
  const contents = [...document.querySelectorAll('.desktop-toc a')]
  const headings = contents.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))))
  let current = -1
  function position() {
    const remaining = document.documentElement.scrollHeight - window.innerHeight
    const ratio = remaining > 0 ? Math.min(1, Math.max(0, window.scrollY / remaining)) : 0
    progress.style.transform = 'scaleX(' + ratio + ')'
    if (!contents.length) return
    const index = headings.findLastIndex(h => h.getBoundingClientRect().top <= 145)
    if (index !== current) {
      contents[current]?.removeAttribute('aria-current')
      contents[index]?.setAttribute('aria-current', 'location')
      current = index
    }
  }
  position()
  window.addEventListener('scroll', position, { passive: true })
  window.addEventListener('resize', position)
  window.addEventListener('load', position)
})()
