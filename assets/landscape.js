// Embedded only at the two painted shores. Make the same choice as CSS
// before the stylesheet arrives, including a phone held horizontally.
(() => {
  const root = document.documentElement
  const lake = location.pathname.startsWith('/fishing/')
  if (!lake) {
    const params = new URLSearchParams(location.search)
    if (params.has('lighthouse')) root.dataset.theme = 'dark'
    else if (params.has('daisy')) root.dataset.theme = 'light'
  }
  const dark = root.dataset.theme === 'dark'
  const name = lake ? 'fishing/' + (dark ? 'night' : 'day') : dark ? 'moonlight' : 'coast'
  const narrow = lake ? '(max-width: 680px) and (min-height: 526px), (max-width: 539px)' : '(max-width: 620px)'
  const avif = CSS.supports('background-image', 'image-set(url("") type("image/avif"))')
  const image = document.createElement('link')
  image.rel = 'preload'
  image.as = 'image'
  image.fetchPriority = 'high'
  image.type = avif ? 'image/avif' : 'image/webp'
  image.href = '/assets/art/' + name + (matchMedia(narrow).matches ? '-small' : '') + (avif ? '.avif' : '.webp')
  document.head.append(image)
})()
