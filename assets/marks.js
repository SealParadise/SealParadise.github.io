// One entry per explicitly saved article. No reading history and no user IDs.
// Article URLs always come from the generated catalogue, never from storage.
export const markPrefix = 'seal.library.'
export const leaves = { maple: '红枫', ginkgo: '银杏', clover: '四叶草', daisy: '雏菊' }
export const noteLimit = 60

export function leafIcon(id) {
  const leaf = Object.hasOwn(leaves, id) ? id : 'maple'
  return `<svg aria-hidden="true" class="pressed-leaf" viewBox="0 0 80 80"><use href="/assets/leaves.svg#${leaf}"></use></svg>`
}

export function parseMark(json) {
  try {
    const m = JSON.parse(json)
    if (!m || m.v !== 1 || !Number.isSafeInteger(m.time) || m.time < 0 || m.time > 8640000000000000 ||
        typeof m.leaf !== 'string' || !Object.hasOwn(leaves, m.leaf) ||
        typeof m.note !== 'string' || m.note.length > noteLimit ||
        typeof m.heading !== 'string' || m.heading.length > 1024 ||
        typeof m.section !== 'string' || m.section.length > 160 ||
        !Number.isSafeInteger(m.page) || m.page < 0 || (m.page && m.heading)) return null
    // A backup can only carry the fields the editor itself would save.
    const { v, time, leaf, note, page, heading, section } = m
    return { v, time, leaf, note, page, heading, section }
  } catch { return null }
}

export function getMark(path) {
  try { return parseMark(localStorage.getItem(markPrefix + path)) } catch { return null }
}

export function saveMark(path, mark) {
  try {
    if (mark) localStorage.setItem(markPrefix + path, JSON.stringify(mark))
    else localStorage.removeItem(markPrefix + path)
    return true
  } catch { return false }
}

// A stored page number is an explicit shortcut. Opening the article alone
// should never start a PDF download.
export function destination(path, mark, pdf, pages) {
  if (pdf && mark.page > 0 && (!pages || mark.page <= pages)) {
    return { href: pdf + '#page=' + mark.page, label: 'PDF 第 ' + mark.page + ' 页', pdf: true }
  }
  if (mark.heading && !pdf) {
    const id = encodeURIComponent(mark.heading.toWellFormed())
    return { href: path + '#' + id, label: mark.section || '上次的小节' }
  }
  return { href: path, label: '文章开头' }
}
