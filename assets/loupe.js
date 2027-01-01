// An ordinary click already opened the picture. Add paging, zoom and
// a way back to this exact illustration without prefetching its neighbours.
const icon = name => `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"></use></svg>`

export function setup(dialog, photos) {
  const picture = dialog.querySelector('img')
  const frame = document.createElement('div')
  const toolbar = document.createElement('div')
  const caption = document.createElement('p')
  frame.className = 'loupe-frame'
  caption.className = 'loupe-caption'
  caption.setAttribute('aria-live', 'polite')
  toolbar.className = 'loupe-tools'
  toolbar.innerHTML = `
    <div class="loupe-pages">
      <button type="button" data-back aria-label="上一张">${icon('left')}</button>
      <span aria-live="polite"></span>
      <button type="button" data-forward aria-label="下一张">${icon('right')}</button>
    </div>
    <button type="button" data-zoom>放大</button>
    <button type="button" data-return title="回到这张图在正文中的位置">回到正文</button>
    <a target="_blank" rel="noopener noreferrer" aria-label="新窗口打开原图" title="新窗口打开原图">${icon('external')}</a>`
  const find = s => toolbar.querySelector(s)
  const zoom = find('[data-zoom]')
  const count = find('span')
  const back = find('[data-back]')
  const forward = find('[data-forward]')
  const original = find('a')
  find('.loupe-pages').hidden = photos.length < 2
  dialog.classList.add('loupe')
  frame.append(picture)
  dialog.append(caption, frame, toolbar)

  let index = 0
  let start
  let ignoreClick = false
  function fit() {
    picture.style.width = ''
    zoom.textContent = '放大'
    zoom.setAttribute('aria-pressed', 'false')
    frame.classList.remove('zoomed')
    frame.removeAttribute('tabindex')
  }
  function toggle(point) {
    if (zoom.disabled || !picture.naturalWidth) return
    if (frame.classList.contains('zoomed')) return fit()
    const box = picture.getBoundingClientRect()
    const x = point ? (point.clientX - box.x) / box.width : .5
    const y = point ? (point.clientY - box.y) / box.height : .5
    // Keep the lightweight preview until the reader asks for pixel detail.
    const photo = photos[index]
    const originalWidth = photo.hasAttribute('data-photo') ? Number(photo.getAttribute('width')) : 0
    const width = Math.max(originalWidth, picture.naturalWidth, Math.round(box.width * 2))
    if (originalWidth > picture.naturalWidth && picture.src !== original.href) picture.src = original.href
    frame.classList.add('zoomed')
    frame.tabIndex = 0
    picture.style.width = width + 'px'
    frame.scrollLeft = x * width - frame.clientWidth / 2
    frame.scrollTop = y * picture.height - frame.clientHeight / 2
    zoom.textContent = '适应'
    zoom.setAttribute('aria-pressed', 'true')
    if (!point) frame.focus({ preventScroll: true })
  }
  function show(img) {
    if (!img) return
    index = photos.indexOf(img)
    fit()
    const source = img.currentSrc || img.srcset.split(' ')[0] || img.src
    if (picture.src !== new URL(source, document.baseURI).href) picture.src = source
    picture.alt = img.alt
    original.href = img.src
    count.textContent = index + 1 + ' / ' + photos.length
    caption.textContent = img.alt || '图 ' + (index + 1)
    back.disabled = index === 0
    forward.disabled = index === photos.length - 1
    zoom.disabled = false
  }
  picture.addEventListener('error', () => {
    if (!dialog.open) return
    const preview = photos[index].currentSrc
    if (picture.src !== original.href && !zoom.disabled) picture.src = original.href
    else if (picture.src === original.href && preview && preview !== original.href && !zoom.disabled) {
      fit()
      zoom.disabled = true
      picture.src = preview
      caption.textContent = '原图暂时无法打开，已返回预览图'
    } else {
      caption.textContent = '这张图片暂时没能打开'
      zoom.disabled = true
    }
  })
  picture.addEventListener('click', e => { if (!ignoreClick) toggle(e) })
  frame.addEventListener('click', e => { if (!ignoreClick && e.target === frame) dialog.close() })
  back.addEventListener('click', () => show(photos[index - 1]))
  forward.addEventListener('click', () => show(photos[index + 1]))
  zoom.addEventListener('click', () => toggle())
  find('[data-return]').addEventListener('click', () => {
    dialog.close()
    photos[index].focus({ preventScroll: true })
    photos[index].scrollIntoView({ block: 'center', behavior: 'instant' })
  })
  dialog.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return
    if (frame.classList.contains('zoomed')) {
      if (e.target === frame && [' ', 'Enter'].includes(e.key)) {
        e.preventDefault()
        fit()
        zoom.focus()
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      show(photos[index + (e.key === 'ArrowLeft' ? -1 : 1)])
    }
  })
  frame.addEventListener('pointerdown', e => {
    ignoreClick = false
    if (!e.isPrimary || e.button !== 0) return
    const drag = frame.classList.contains('zoomed')
    if (drag && e.pointerType !== 'mouse') return
    start = { x: e.clientX, y: e.clientY, id: e.pointerId, drag, left: frame.scrollLeft, top: frame.scrollTop }
  })
  frame.addEventListener('pointermove', e => {
    if (!start?.drag || e.pointerId !== start.id || !e.buttons) return
    const dx = start.x - e.clientX, dy = start.y - e.clientY
    if (!ignoreClick && Math.hypot(dx, dy) < 4) return
    if (!ignoreClick) frame.setPointerCapture(e.pointerId)
    ignoreClick = true
    frame.scrollLeft = start.left + dx
    frame.scrollTop = start.top + dy
  })
  frame.addEventListener('pointercancel', () => { start = null })
  frame.addEventListener('pointerup', e => {
    if (start?.id !== e.pointerId) return
    const { drag } = start
    const dx = e.clientX - start.x, dy = e.clientY - start.y
    start = null
    if (drag || Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy) * 1.5) return
    ignoreClick = true
    show(photos[index + (dx < 0 ? 1 : -1)])
  })
  return show
}
