// Native lazy loading can still pull an entire phone-sized feed on arrival.
// Keep the first three cards ready, then unpack covers just ahead of the reader.
(() => {
  const pending = [...document.querySelectorAll('.thumb template')]
  const reveal = thumb => {
    const template = thumb.querySelector('template')
    if (template) template.replaceWith(template.content)
  }
  const revealAll = () => pending.forEach(t => { if (t.parentElement) reveal(t.parentElement) })
  if (!window.IntersectionObserver) return revealAll()
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      reveal(target)
    }
  }, { rootMargin: '360px 0px' })
  for (const template of pending) observer.observe(template.parentElement)
  window.addEventListener('beforeprint', revealAll, { once: true })
})()
