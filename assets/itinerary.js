// The short IDs travel with a hand-picked itinerary. Moving a building on
// the drawing won't break a route printed on an earlier visit.
export const places = [
  { id: 'sky', x: 280, y: 121, name: '观星台', href: '/observatory/', hint: '从一颗星出发，连出一架纸飞机。' },
  { id: 'light', x: 625, y: 131, name: '晚安灯塔', href: '/?lighthouse', hint: '点亮塔灯，等海上的小船回一封信。' },
  { id: 'pond', x: 131, y: 328, name: '虎溪小钓', href: '/fishing/', hint: '等浮漂沉下去，钓一篇旧文上岸。' },
  { id: 'books', x: 392, y: 314, name: '奚书馆', href: '/library/', hint: '翻一本小书，看看窗边落下的红叶。' },
  { id: 'daisy', x: 651, y: 333, name: '雏菊坡', href: '/?daisy', hint: '摸摸小海豹的头，三次就有花环啦。' },
  { id: 'tide', x: 136, y: 553, name: '漂流瓶', href: '/?festival', hint: '挑个喜欢的日子，收一枚节日邮票。' },
  { id: 'post', x: 382, y: 534, name: '海豹邮局', href: '/postcards/', hint: '把沿途的风景，寄给想起的那个人。' },
  { id: 'dawn', x: 654, y: 560, name: '日出码头', href: '/observatory/#dawn', hint: '坐到小海豹身边，等太阳跳出海面。' }
]

const index = new Map(places.map(p => [p.id, p]))

// Only the three public stop IDs and the current stop travel with the
// ticket. No account, visit counter or cross-tab state is involved.
export function stationLink(ids, n) {
  const [url, hash] = index.get(ids[n]).href.split('#')
  return url + (url.includes('?') ? '&' : '?') + 'walk=' + ids.join('.') + '.' + (n + 1) +
    (hash ? '#' + hash : '')
}

export function readTicket(url) {
  const parts = url.searchParams.get('walk')?.split('.')
  if (parts?.length !== 4 || !/^[123]$/.test(parts[3])) return
  const ids = parts.slice(0, 3)
  if (new Set(ids).size !== 3 || ids.some(id => !index.has(id))) return
  const n = Number(parts[3]) - 1
  if (new URL(index.get(ids[n]).href, url).pathname !== url.pathname) return
  return { ids, n }
}

export function showTicket() {
  const ticket = readTicket(new URL(location.href))
  const root = document.documentElement
  if (!ticket) return delete root.dataset.trip
  const { ids, n } = ticket
  const map = '/walk/#via=' + ids.join('.')
  const nav = document.createElement('nav')
  nav.className = 'trip-bar'
  nav.setAttribute('aria-label', '散步路线')
  nav.hidden = true
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"></use></svg>`
  nav.innerHTML = `<a href="${map}" aria-label="回到这张散步图" title="回到这张散步图">${icon('compass')}<span>散步图</span></a>
    <ol>${ids.map((id, i) => `<li>${i ? icon('right') : ''}
      <a href="${stationLink(ids, i)}"${i === n ? ' aria-current="step"' : ''}>${index.get(id).name}</a>
    </li>`).join('')}</ol>
    <button type="button" aria-label="收起散步路线" title="收起散步路线">${icon('close')}</button>`
  const footer = document.querySelector('footer.site-footer a[href="/walk/"]')
  if (footer) footer.href = map
  nav.querySelector('button').addEventListener('click', () => {
    const url = new URL(location.href)
    url.searchParams.delete('walk')
    history.replaceState(history.state, '', url)
    nav.remove()
    if (footer) footer.href = '/walk/'
    delete root.dataset.trip
    document.querySelector('.brand').focus({ preventScroll: true })
  })
  document.querySelector('.site-header').after(nav)
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = '/assets/itinerary.css'
  css.onload = () => { nav.hidden = false }
  css.onerror = () => { delete root.dataset.trip }
  document.head.append(css)
}
