// Loaded alongside the article index on the first search. The extra stops
// are local links, not a log of the reader's activity.
export const stops = [
  ['海风岬散步图', '/walk/', '地图 散步 旅行 路线 带路', 'compass'],
  ['海风号 · 海豹邮船', '/voyage/', '航海 航道 海图 出海 登船 小船 送信 拼图 领航', 'compass'],
  ['海风号纸剧场', '/voyage/theatre/', '拉纸条 手工 剪纸 打印 图纸 靠岸', 'mail'],
  ['海风照相亭', '/booth/', '海豹 合影 合照 拍照 三连拍 大头贴 相片 相纸 头像 照片', 'postcard'],
  ['海风慢车', '/train/', '火车 列车 车票 车站 旧文 车窗 擦雾 雾窗 画画 涂鸦 夜班车', 'archive'],
  ['奚书馆', '/library/', '书单 借书 借书卡 纸书签', 'book'],
  ['我的书架', '/library/#shelf', '书签 继续阅读 接着读', 'bookmark'],
  ['海豹邮局', '/postcards/', '明信片 寄信 写信 邮票', 'postcard'],
  ['虎溪小钓', '/fishing/', '虎溪谷 钓鱼 鱼笺 鱼票', 'fish'],
  ['观星台', '/observatory/', '星座 望远镜 连星星 星光票 星图', 'spark'],
  ['海风岬的日出', '/observatory/#dawn', '早安 日出 清晨 晨光', 'sun'],
  ['节日邮册', '/?festival', '漂流瓶 邮票 节日票', 'stamp'],
  ['二十四节气', '/?festival=terms', '节气年历 日历', 'calendar'],
  ['晚安灯塔', '/?lighthouse', '星夜 点灯', 'moon'],
  ['雏菊花环', '/?daisy', '摸头 摸摸', 'waves']
]
const filters = { all: '全部', web: '网页正文', pdf: 'PDF', short: 'PDF ≤ 10 页' }
const lower = s => s.toLowerCase()

function index(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  if (doc.querySelector('parsererror')) throw Error('索引格式错误')
  return Array.from(doc.querySelectorAll('entry'), entry => {
    const value = name => entry.querySelector(name).textContent
    const title = value('title'), day = value('date'), category = value('category')
    const summary = value('summary'), text = value('content')
    const tags = [...entry.querySelectorAll('tag')].map(tag => tag.textContent)
    const attachment = entry.querySelector('pdf')
    const pages = Number(attachment?.getAttribute('pages')) || 0
    const format = attachment ? 'PDF' + (pages ? ' · ' + pages + ' 页' : '') : '网页正文'
    const topic = entry.querySelector('lesson')?.textContent || ''
    const keys = [title, [category, ...tags, day, format, topic].join(' '), summary, text].map(lower)
    const sections = [...entry.querySelectorAll('section')].map(section => {
      const at = Number(section.getAttribute('at'))
      return { at, id: section.getAttribute('id'), title: text.slice(at, at + Number(section.getAttribute('length'))) }
    })
    return { title, summary, text, day, category, keys, sections, pages, format, pdf: !!attachment, url: value('url') }
  })
}

// Only jump into the article when a keyword calls for its text. A title,
// date or tag match should still lead to the beginning.
export function locate(article, words) {
  const { keys, sections, text } = article
  const inText = words.filter(word => !keys[0].includes(word) && !keys[1].includes(word) && keys[3].includes(word))
  if (!inText.length) return { snippet: article.summary }
  let best = -1, offset = 0, match
  const blocks = [{ at: 0 }, ...sections]
  for (const [i, section] of blocks.entries()) {
    const end = blocks[i+1]?.at ?? text.length
    const part = keys[3].slice(section.at, end)
    const hits = inText.filter(w => part.includes(w))
    const score = hits.length * 2 + Number(hits.some(w => lower(section.title || '').includes(w)))
    if (!hits.length || score <= best) continue
    best = score
    offset = section.at + part.indexOf(hits[0])
    match = section
  }
  const start = Math.max(match?.at || 0, offset - 22)
  const snippet = (start ? '…' : '') + text.slice(start, start + 76) + (start + 76 < text.length ? '…' : '')
  return { snippet, section: match?.id && !article.pdf ? match : null }
}

function matchArticles(articles, words, kind) {
  const eligible = articles.filter(a => kind === 'all' || (kind === 'web' && !a.pdf) ||
    (kind === 'pdf' && a.pdf) || (kind === 'short' && a.pdf && a.pages && a.pages <= 10))
  if (!words.length) return kind === 'all' ? eligible.slice(0, 6) : eligible
  return eligible.map(article => {
    const fields = words.map(word => article.keys.findIndex(key => key.includes(word)))
    return { article, score: fields.includes(-1) ? -1 : fields.reduce((n, field) => n + field, 0) }
  }).filter(row => row.score >= 0).sort((a,b) => a.score - b.score).map(row => row.article)
}

function element(name, value = '') {
  const node = document.createElement(name)
  node.textContent = value
  return node
}

function highlight(name, text, words) {
  const el = element(name)
  const source = lower(text)
  let i = 0
  while (i < text.length) {
    let next = text.length, length = 0
    for (const word of words) {
      const at = source.indexOf(word, i)
      if (at >= 0 && at < next) { next = at; length = word.length }
    }
    el.append(text.slice(i, next))
    if (!length) break
    el.append(element('mark', text.slice(next, next + length)))
    i = next + length
  }
  return el
}

function postLink(article, words) {
  const { snippet, section } = locate(article, words)
  const link = element('a')
  link.href = article.url + (section ? '#' + encodeURIComponent(section.id) : '')
  link.append(highlight('strong', article.title, words))
  link.append(element('small', [article.day, article.category, article.format].join(' · ')))
  if (section) {
    const jump = element('span', '跳到  ·  ' + section.title)
    jump.className = 'search-jump'
    link.append(jump)
  }
  if (words.length) link.append(highlight('p', snippet, words))
  return link
}

function shortcut([title, url, , icon]) {
  const link = element('a')
  link.href = url
  link.className = 'search-stop'
  link.innerHTML = `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${icon}"></use></svg>`
  link.append(element('strong', title), element('small', '直达'))
  return link
}

export function setup(dialog, xml) {
  const articles = index(xml)
  const input = dialog.querySelector('input')
  const info = dialog.querySelector('.search-info')
  const results = dialog.querySelector('.results')
  const choices = element('div')
  choices.className = 'search-filters'
  choices.setAttribute('role','group')
  choices.setAttribute('aria-label','筛选文章')
  let kind = 'all'
  let selected = 0
  for (const [key, label] of Object.entries(filters)) {
    const button = element('button', label)
    button.type = 'button'
    button.addEventListener('click', () => {
      kind = key
      show()
    })
    choices.append(button)
  }
  info.before(choices)
  input.setAttribute('role', 'combobox')
  input.setAttribute('aria-autocomplete', 'list')
  input.setAttribute('aria-controls', 'search-results')
  input.setAttribute('aria-expanded', 'true')
  results.setAttribute('role', 'listbox')
  results.setAttribute('aria-label', '查询结果')
  results.id = 'search-results'

  function select(n) {
    const items = results.children
    if (!items.length) return
    items[selected]?.setAttribute('aria-selected','false')
    selected = (n + items.length) % items.length
    const current = items[selected]
    current.setAttribute('aria-selected','true')
    input.setAttribute('aria-activedescendant',current.id)
    current.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }

  function show() {
    if (!dialog.open) return
    const words = lower(input.value).trim().split(/\s+/).filter(Boolean)
    const list = matchArticles(articles, words, kind)
    const direct = kind === 'all' && words.join('').length >= 2 ? stops.filter(([title, , tags]) =>
      words.every(w => (title + ' ' + tags).includes(w))) : []
    const total = [direct.length && direct.length + ' 个去处', list.length && list.length + ' 篇文章'].filter(Boolean)
    info.textContent = !words.length && kind === 'all' ? '最新文章' : total.length
      ? '找到 ' + total.join('，') : '没有找到，试试其他关键词或筛选条件。'
    Object.keys(filters).forEach((key, i) => choices.children[i].setAttribute('aria-pressed', String(kind === key)))
    const items = [...direct.map(shortcut), ...list.map(a => postLink(a, words))]
    for (const [i,item] of items.entries()) {
      item.id = 'result-' + i
      item.setAttribute('role','option')
      item.setAttribute('aria-selected','false')
      item.tabIndex = -1
    }
    input.removeAttribute('aria-activedescendant')
    results.replaceChildren(...items)
    results.scrollTop = 0
    select(0)
  }
  results.addEventListener('click', event => {
    if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey) dialog.close()
  })
  input.addEventListener('input', show)
  input.addEventListener('keydown', event => {
    if (event.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      select(selected + (event.key === 'ArrowDown' ? 1 : -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      results.children[selected]?.click()
    }
  })
  return show
}
