import { leaves, leafIcon, noteLimit, getMark, saveMark, destination } from './marks.js'

const symbol = id => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${id}"></use></svg>`

function editor(pdf, pages, leaf) {
  return `<div class="slip-paper">
    <button type="button" class="icon-button" aria-label="关闭书签" data-close>${symbol('close')}</button>
    <div class="slip-heading">
      <h2 id="slip-title" tabindex="-1" autofocus></h2>
      <p class="slip-article"></p>
    </div>
    <form>
      <a class="slip-previous" hidden>${symbol('bookmark')}<span></span>${symbol('right')}</a>
      <fieldset>
        <legend>选一枚书签</legend>
        <div class="pressed-flowers">
          ${Object.entries(leaves).map(([id, label]) => `<label>
            <input type="radio" name="leaf" value="${id}"${id === leaf ? ' checked' : ''}>
            ${leafIcon(id)}<span>${label}</span>
          </label>`).join('')}
        </div>
      </fieldset>
      ${pdf ? `<label>PDF 页码<small>${pages ? '共 ' + pages + ' 页，' : ''}选填</small>
        <input name="page" type="number" min="1"${pages ? ' max="' + pages + '"' : ''} inputmode="numeric" placeholder="手动记下读到的页码"></label>`
        : '<label>夹在何处<select name="heading"></select></label>'}
      <label>给下次的自己<small>选填</small>
        <input name="note" maxlength="${noteLimit}" type="text" placeholder="读到这里时，你在想什么？" autocomplete="off"></label>
      <p class="slip-help" role="status">只保存在这个浏览器里。</p>
      <div class="slip-actions">
        <a href="/library/#shelf">${symbol('book')} 我的书架</a>
        <button type="button" data-remove>取下</button>
        <button type="submit" class="btn primary"></button>
      </div>
    </form>
    <div class="slip-receipt" hidden>
      <div class="slip-leaf"></div>
      <p role="status"></p>
      <div class="slip-actions">
        <a href="/library/#shelf">${symbol('book')} 我的书架</a>
        <button type="button" class="btn primary" data-done>继续阅读</button>
      </div>
    </div>
  </div>`
}

export function editMark({ path, pdf, button, reflectMark, readingLine }) {
  const source = button.closest('dialog')
  // A slow request must not open on top of another task or an already closed outline.
  if ((source && !source.open) || document.querySelector('dialog[open]') !== source) return
  const previous = getMark(path)
  const pages = Number(pdf?.dataset.pages) || 0
  const dialog = document.createElement('dialog')
  dialog.className = 'bookmark-editor'
  dialog.setAttribute('aria-labelledby', 'slip-title')
  dialog.innerHTML = editor(pdf, pages, previous?.leaf || 'maple')
  const find = selector => dialog.querySelector(selector)
  const title = find('h2')
  const form = find('form')
  const fields = form.elements
  const remove = find('[data-remove]')
  const receipt = find('.slip-receipt')
  const help = find('.slip-help')

  title.textContent = previous ? '我的书签' : '夹一枚书签'
  find('.slip-article').textContent = document.querySelector('.reader h1').textContent
  fields.note.value = previous?.note || ''
  remove.hidden = !previous
  find('[type=submit]').textContent = previous ? '更新书签' : '夹在这里'
  if (pdf) {
    fields.page.value = previous?.page || ''
  } else {
    const select = fields.heading
    const headings = [...document.querySelectorAll('.prose :is(h2,h3,h4,h5,h6)[id]')]
    if (!headings.length) select.parentElement.hidden = true
    select.add(new Option('文章开头', ''))
    for (const h of headings) select.add(new Option(h.textContent.trim(), h.id))
    const active = headings.findLast(h => h.getBoundingClientRect().top <= readingLine)
    select.value = active?.id || previous?.heading || ''
    if (select.selectedIndex < 0) select.selectedIndex = 0
  }
  if (previous) {
    const jump = find('.slip-previous')
    const dest = destination(path, previous, pdf?.dataset.preview, pages)
    jump.querySelector('span').textContent = '上次读到 · ' + dest.label
    jump.href = dest.href
    jump.hidden = false
    if (dest.pdf) {
      jump.target = '_blank'
      jump.rel = 'noopener noreferrer'
    } else {
      jump.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        dialog.close()
        const heading = document.getElementById(previous.heading)
        const target = heading?.closest('.prose') ? heading : document.querySelector('.reader h1')
        target.scrollIntoView({ block: 'start' })
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      })
    }
  }

  function complete(mark) {
    if (JSON.stringify(getMark(path)) !== JSON.stringify(previous)) {
      help.textContent = '别的标签页改过这枚书签。请关掉书签再打开，看看新内容。'
      help.classList.add('slip-error')
      return
    }
    if (!saveMark(path, mark)) {
      help.textContent = '浏览器没能保存这次修改。请检查存储权限或剩余空间。'
      help.classList.add('slip-error')
      return
    }
    reflectMark()
    form.hidden = true
    title.textContent = mark ? '书签夹好啦' : '书签已取下'
    find('.slip-leaf').innerHTML = leafIcon((mark || previous).leaf)
    find('.slip-receipt p').textContent = mark
      ? '我替你压住这一页，风再大也吹不跑。' : '这片' + leaves[previous.leaf] + '，就还给风吧。'
    receipt.hidden = false
    title.focus()
    dialog.scrollTop = 0
  }

  form.addEventListener('submit', event => {
    event.preventDefault()
    const page = fields.page?.valueAsNumber || 0
    if (!Number.isSafeInteger(page)) {
      help.textContent = '请检查页码。'
      fields.page?.focus()
      return
    }
    const heading = fields.heading?.value || ''
    complete({
      v: 1, time: Date.now(), leaf: fields.leaf.value, note: fields.note.value.trim(),
      page, heading, section: heading ? fields.heading.selectedOptions[0].textContent.slice(0, 160) : ''
    })
  })
  remove.addEventListener('click', () => {
    if (remove.dataset.confirm) return complete(null)
    remove.dataset.confirm = 'true'
    remove.textContent = '确认取下'
    help.textContent = '取下后，页码、小节和寄语也会一起移除。'
  })
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('[data-close], [data-done]')) dialog.close()
  })
  dialog.addEventListener('close', () => dialog.remove(), { once: true })
  source?.close()
  document.body.append(dialog)
  dialog.showModal()
}
