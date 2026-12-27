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
  function restoreFlower() {
    try {
      root.toggleAttribute('data-daisy', sessionStorage.getItem('seal.daisy') === '1')
    } catch { /* The flower can still be worn on this page. */ }
  }
  restoreFlower()
  window.addEventListener('pageshow', event => { if (event.persisted) restoreFlower() })
  // A shared view of the coast does not change the reader's saved preference.
  if (location.pathname === '/') {
    const params = new URLSearchParams(location.search)
    if (params.has('lighthouse')) root.dataset.theme = 'dark'
    else if (params.has('daisy')) root.dataset.theme = 'light'
  }
})()
