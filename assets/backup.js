import { getMark, leafIcon, markPrefix, parseMark } from './marks.js'
import { saveFile } from './paper.js'

// Use only the local catalogue's article paths. A backup cannot introduce
// destinations, markup, or values for unrelated localStorage keys.
const format = 'seal.library.v1'
export const maxBytes = 1024 * 1024

export function pack(catalogue) {
  const bookmarks = []
  for (const path of catalogue.keys()) {
    const mark = getMark(path)
    if (mark) bookmarks.push({ path, mark })
  }
  return { format, bookmarks }
}

export function unpack(text, catalogue, storage) {
  const file = JSON.parse(text)
  if (file?.format !== format || !Array.isArray(file.bookmarks)) throw Error('格式不对')
  const seen = new Set(), fresh = []
  let kept = 0, skipped = 0
  for (const record of file.bookmarks) {
    const { path, mark: value } = record
    if (typeof path !== 'string' || seen.has(path)) throw Error('无效或重复的文章')
    seen.add(path)
    const item = catalogue.get(path)
    if (!item) { skipped++; continue }
    const mark = parseMark(JSON.stringify(value))
    const { pdf, pages } = item.dataset
    if (!mark || (pdf && (mark.heading || (Number(pages) && mark.page > Number(pages)))) ||
        (!pdf && mark.page)) throw Error('书签内容有误')
    if (storage.getItem(markPrefix + path) !== null) kept++
    else fresh.push({ path, mark, item })
  }
  return { fresh, kept, skipped }
}

// Recheck before writing in case another tab changed the shelf during
// preview. Existing bookmarks, even unreadable ones, are never replaced.
export function restore(fresh, storage) {
  const added = []
  try {
    for (const { path, mark } of fresh) {
      const key = markPrefix + path
      if (storage.getItem(key) !== null) continue
      const json = JSON.stringify(mark)
      storage.setItem(key, json)
      added.push([key, json])
    }
  } catch (error) {
    for (const [key, json] of added) {
      if (storage.getItem(key) === json) storage.removeItem(key)
    }
    throw error
  }
  return added.length
}

export function moveShelf(root, catalogue, title, refresh) {
  const box = document.createElement('dialog')
  box.className = 'shelf-backup'
  box.setAttribute('aria-labelledby', 'backup-title')
  box.innerHTML = `<div>
    <button type="button" class="icon-button" aria-label="关闭书签搬家" data-close>
      <svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#close"></use></svg>
    </button>
    <h2 id="backup-title" tabindex="-1" autofocus>${leafIcon('ginkgo')}书签搬家</h2>
    <p data-tip></p>
    <div class="backup-actions">
      <button type="button" class="btn primary" data-pack></button>
      <button type="button" class="btn" data-choose>选择备份文件</button>
      <input type="file" accept=".json,application/json" aria-label="书签备份" hidden>
    </div>
    <p role="status"></p>
    <ul hidden aria-label="待放回的书签" tabindex="0"></ul>
    <button type="button" class="btn primary" data-restore hidden></button>
    <p class="backup-privacy">文件含明文寄语，只在本机读写。请妥善保管。</p>
  </div>`
  const find = s => box.querySelector(s)
  const output = find('[role="status"]')
  const download = find('[data-pack]')
  const choose = find('[data-choose]')
  const input = find('input')
  const list = find('ul')
  const confirm = find('[data-restore]')
  let pending
  function reset() {
    pending = null
    list.replaceChildren()
    list.hidden = confirm.hidden = true
    const count = pack(catalogue).bookmarks.length
    download.hidden = !count
    find('[data-tip]').textContent = count ? '下载备份，在另一台设备的奚书馆选取这个文件，就能接着读。'
      : '有以前存下的书签吗？选取奚书馆的备份文件，先看看里面有哪些书。'
    download.textContent = '备份 ' + count + ' 枚书签'
  }
  download.addEventListener('click', () => {
    const data = pack(catalogue)
    if (!data.bookmarks.length) {
      reset()
      output.textContent = '书架上暂时没有书签。'
      return
    }
    try {
      const json = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const date = new Date().toLocaleDateString('sv-SE')
      saveFile(json, '奚书馆-书签-' + date + '.json')
      output.textContent = '已生成 ' + data.bookmarks.length + ' 枚书签的备份，请查看下载。'
    } catch { output.textContent = '暂时没能下载，请重试。' }
  })
  choose.addEventListener('click', () => input.click())
  input.addEventListener('change', async () => {
    const file = input.files[0]
    if (!file) return
    input.value = ''
    reset()
    if (file.size > maxBytes) {
      output.textContent = '文件超过 1 MB，请选择奚书馆下载的书签备份。'
      return
    }
    choose.disabled = true
    try {
      const text = await file.text()
      if (!box.open) return
      const { fresh, kept, skipped } = unpack(text, catalogue, localStorage)
      output.textContent = [fresh.length ? '可放回 ' + fresh.length + ' 枚' : '没有新书签',
        kept && '保留本机已有的 ' + kept + ' 枚', skipped && '跳过馆外文章 ' + skipped + ' 篇']
        .filter(Boolean).join('，') + '。'
      if (!fresh.length) return
      pending = fresh
      for (const { mark, item } of fresh) {
        const row = document.createElement('li')
        row.innerHTML = leafIcon(mark.leaf) + '<span></span>'
        row.querySelector('span').textContent = title(item)
        list.append(row)
      }
      confirm.textContent = '放回这 ' + fresh.length + ' 枚书签'
      list.hidden = confirm.hidden = false
      if (box.scrollHeight > box.clientHeight) confirm.scrollIntoView({ block: 'nearest' })
    } catch {
      output.textContent = '没读懂这份备份。请选择奚书馆导出的 JSON 文件。'
    } finally { choose.disabled = false }
  })
  confirm.addEventListener('click', () => {
    if (!pending) return
    try {
      const count = restore(pending, localStorage)
      output.textContent = count ? '已放回 ' + count + ' 枚书签，可以接着读了。' : '这些书签已经在架上了。'
      reset()
      find('h2').focus()
    } catch { output.textContent = '没能放回书签。请检查浏览器的存储权限或剩余空间。' }
    refresh()
  })
  box.addEventListener('click', e => {
    if (e.target === box || e.target.closest('[data-close]')) box.close()
  })
  box.addEventListener('close', () => box.remove(), { once: true })
  root.append(box)
  reset()
  box.showModal()
}
