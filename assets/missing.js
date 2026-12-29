// A small directory is baked into the error page. Only paths and titles
// already in that directory can appear on a sign, never a visitor's URL.
const normal = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
function difference(a, b) {
  if (a === b) return 0
  const limit = a.length >= 12 ? 2 : 1
  if (a.length < 5 || Math.abs(a.length - b.length) > limit) return Infinity
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (const [i, left] of a.split('').entries()) {
    const next = [i + 1]
    for (let j = 0; j < b.length; j++) {
      next.push(Math.min(next[j] + 1, row[j+1] + 1, row[j] + Number(left !== b[j])))
    }
    row = next
    if (Math.min(...row) > limit) return Infinity
  }
  return row.at(-1) <= limit ? row.at(-1) : Infinity
}

export function directions(path, directory) {
  let name
  try {
    const parts = decodeURIComponent(path).replace(/\/index\.html?\/?$/i, '').split('/').filter(Boolean)
    name = (parts.pop() || '').replace(/^\d{4}-\d\d-\d\d-/, '')
  } catch { return [] }
  if (!name || name.length > 140) return []
  const query = normal(name.replace(/\.(?:html?|pdf|md)$/i, ''))
  if (query.length < 2) return []
  const matches = []
  let best = Infinity
  for (const [url, title, pdf] of directory) {
    const slug = url.split('/').at(-2)
    const attachment = pdf ? normal(pdf.replace(/\.pdf$/i, '')) : ''
    const score = attachment === query ? 0
      : Math.min(difference(query, normal(slug)), difference(query, normal(title)))
    if (!Number.isFinite(score) || score > best) continue
    if (best > score) matches.length = 0
    best = score
    matches.push([url, title])
  }
  return matches.slice(0, 3)
}

if (typeof document !== 'undefined') {
  const nav = document.querySelector('.signposts')
  const guesses = directions(location.pathname, JSON.parse(nav.dataset.directory))
  const links = nav.querySelectorAll('a')
  for (const [i, [url, title]] of guesses.entries()) {
    const sign = links[i]
    sign.href = url
    sign.querySelector('use').setAttribute('href', '/assets/icons.svg#file')
    sign.querySelector('small').textContent = '你可能在找 · ' + url.slice(1, 11).replaceAll('/', '.')
    sign.querySelector('strong').textContent = title
    sign.title = title
    sign.classList.add('found')
  }
}
