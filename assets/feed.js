// Native lazy loading can still pull an entire phone-sized feed on arrival.
// Keep the first three cards ready, then unpack covers just ahead of the reader.
(() => {
  const pending = [...document.querySelectorAll('.thumb template')]
  // Browsers that skip sizes="auto" still need the right fallback for the
  // selected view, including cards that have not left their template yet.
  const root = document.documentElement
  const images = [...document.querySelectorAll('.thumb img'), ...pending.map(t => t.content.querySelector('img'))]
    .filter(img => img?.srcset)
  const listSizes = images[0]?.sizes
  const gridSizes = 'auto, (max-width: 620px) calc(91vw - 26px), (max-width: 730px) calc(45.5vw - 39.5px), ' +
    '(max-width: 980px) calc(46vw - 45.5px), (max-width: 1150px) calc(46vw - 182.5px), ' +
    '(max-width: 1288px) calc(45vw - 206.5px), 374px'
  let observer, scrolled = false
  const sizeCovers = () => {
    const sizes = root.dataset.view === 'grid' ? gridSizes : listSizes
    for (const img of images) if (img.sizes !== sizes) img.sizes = sizes
    if (scrolled) watch()
  }
  if (root.dataset.view === 'grid') sizeCovers()
  new MutationObserver(sizeCovers).observe(root, { attributeFilter: ['data-view'] })

  const reveal = thumb => {
    const template = thumb.querySelector('template')
    if (template) template.replaceWith(template.content)
  }
  const revealAll = () => pending.forEach(t => { if (t.parentElement) reveal(t.parentElement) })
  if (!window.IntersectionObserver) return revealAll()
  // Phone grids need a longer lead for larger pictures, but only once the
  // reader scrolls. Leave initial traffic and the smaller list unchanged.
  const phoneGrid = () => root.dataset.view === 'grid' && matchMedia('(max-width: 620px)').matches
  function watch() {
    observer?.disconnect()
    observer = new IntersectionObserver((entries, self) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        self.unobserve(target)
        reveal(target)
      }
    }, { rootMargin: scrolled && phoneGrid() ? '360px 0px 640px' : '360px 0px' })
    for (const t of pending) if (t.parentElement) observer.observe(t.parentElement)
  }
  watch()
  window.addEventListener('scroll', () => {
    scrolled = true
    if (phoneGrid()) watch()
  }, { once: true, passive: true })
  window.addEventListener('beforeprint', revealAll, { once: true })
})()
