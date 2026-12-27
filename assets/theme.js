// Apply saved preferences before painting the page.
(() => {
  const root = document.documentElement
  root.classList.remove('no-js')
  root.dataset.theme = 'light'
  root.dataset.view = 'list'
  try {
    if (localStorage.getItem('seal.theme') === 'dark') root.dataset.theme = 'dark'
    if (localStorage.getItem('seal.view') === 'grid') root.dataset.view = 'grid'
  } catch { /* Storage may be disabled. The controls still work for this visit. */ }
  // A shared night view does not change the reader's saved preference.
  if (location.pathname === '/' && new URLSearchParams(location.search).has('lighthouse')) {
    root.dataset.theme = 'dark'
  }
})()
