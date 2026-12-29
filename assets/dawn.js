// The nickname lives in a share link. Display text only, even for a broken
// or hand-edited fragment. Neither the name nor the time is persisted.
function nickname(value) {
  return value.replace(/[\p{Cc}\p{Bidi_Control}]/gu, '').trim().slice(0, 12).toWellFormed()
}

function recipient(hash) {
  if (!hash.startsWith('#dawn=') || hash.length > 192) return ''
  try { return nickname(decodeURIComponent(hash.slice(6))) } catch { return '' }
}

export function letter(t, name) {
  if (t < .2) return [name ? '给 ' + name + ' 的信' : '天亮前的信', '有些字，要借一点晨光才能读。']
  if (t < .41) return ['海风醒了', '小船先起了床，替我们到海上探探路。']
  if (t < .66) return ['第一缕光', '灯塔把夜班交给了太阳，小海豹打了个哈欠。']
  if (t < .91) return ['有一封信正在降落', '风说，快伸手。它从昨晚就开始送了。']
  return [name ? '早安，' + name + '。' : '早安。', '你睡着的这段时间，我替你看了一会儿海。']
}

export function morningDesk(dialog, draw) {
  const find = selector => dialog.querySelector(selector)
  const canvas = find('canvas')
  const heading = find('h2')
  const line = find('.dawn-line')
  const slider = find('input[type=range]')
  const play = find('[data-play]')
  const print = find('[data-print-dawn]')
  const form = find('form')
  const name = form.elements.recipient
  const note = find('.morning-status')
  const manual = find('.morning-link')
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let time = 0
  let frame = 0

  function say() {
    const [title, text] = letter(time, nickname(name.value))
    if (heading.textContent !== title) heading.textContent = title
    if (line.textContent !== text) line.textContent = text
  }
  function reflect() {
    play.textContent = frame ? '暂停' : time === 1 ? '再看一遍'
      : calm.matches ? '直接到清晨' : time > 0 ? '继续看日出' : '一起看日出'
    play.setAttribute('aria-label', play.textContent)
  }
  function set(value) {
    time = value
    say()
    slider.value = Math.round(100*time)
    const phase = time < .2 ? '深夜' : time < .41 ? '破晓' : time < .66 ? '日出' : '清晨'
    slider.setAttribute('aria-valuetext', phase + '，' + slider.value + '%')
    draw(canvas, time)
  }
  function resize() {
    if (!dialog.open) return
    const width = Math.min(1680, Math.round(canvas.clientWidth * Math.min(2.5, window.devicePixelRatio)))
    if (!width || width === canvas.width) return
    canvas.width = width
    canvas.height = Math.round(width * 740/1200)
    draw(canvas, time)
  }
  const observer = new ResizeObserver(resize)
  function pause() {
    cancelAnimationFrame(frame)
    frame = 0
    reflect()
  }
  function toggle() {
    if (frame) return pause()
    if (calm.matches) {
      set(time === 1 ? 0 : 1)
      return reflect()
    }
    if (time === 1) set(0)
    const started = performance.now() - time * 9600
    let previous = 0
    function tick(now) {
      if (!dialog.open || document.hidden) return pause()
      const elapsed = Math.max(0,now - started) / 9600
      if (now-previous >= 1000/30 || elapsed >= 1) {
        set(Math.min(1, elapsed))
        previous = now
      }
      if (time === 1) pause()
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    reflect()
  }
  play.addEventListener('click', toggle)
  // Keep the visit silent unless the listener explicitly asks for waves.
  const listen = find('[data-listen]')
  listen.hidden = !window.AudioContext
  let sea
  function quiet() {
    if (!sea) return
    const { context, fade } = sea
    sea = null
    delete listen.dataset.sounding
    listen.querySelector('span').textContent = '听海'
    listen.title = '听三阵海浪，约 22 秒'
    if (fade && context.state === 'running' && !document.hidden) {
      fade()
      setTimeout(() => context.close(), 180)
    } else context.close()
  }
  listen.addEventListener('click', async () => {
    if (sea) return quiet()
    let context
    try {
      context = new AudioContext()
      sea = { context }
      listen.dataset.sounding = ''
      listen.querySelector('span').textContent = '静音'
      listen.title = '关掉海浪声'
      const [{ wash }] = await Promise.all([import('./surf.js'), context.resume()])
      if (sea?.context !== context) return
      if (!dialog.open || document.hidden) return quiet()
      sea.fade = wash(context, () => { if (sea?.context === context) quiet() })
    } catch {
      if (sea?.context !== context) return
      quiet()
      note.textContent = '暂时听不到海浪声，仍可以照常看日出。'
    }
  })
  slider.addEventListener('input', () => {
    set(slider.valueAsNumber / 100)
    pause()
  })
  slider.addEventListener('pointerdown', pause)
  name.addEventListener('input', () => {
    say()
    manual.hidden = true
    note.textContent = ''
  })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    const who = nickname(name.value)
    const url = new URL(location.pathname, location.origin)
    url.hash = 'dawn' + (who ? '=' + encodeURIComponent(who) : '')
    try {
      await navigator.clipboard.writeText(url.href)
      note.textContent = '链接已复制。把它分享给想问早的人吧。'
    } catch {
      manual.hidden = false
      manual.value = url.href
      manual.focus()
      manual.select()
      note.textContent = '请手动复制上面的链接。'
    }
  })
  print.addEventListener('click', async () => {
    pause()
    print.disabled = true
    note.textContent = '正在晾干画纸…'
    try {
      await printMorning(draw, time, letter(time, nickname(name.value)))
      note.textContent = '画好啦，请查看下载。'
    } catch { note.textContent = '画纸还没准备好，请再试一次。' }
    finally { print.disabled = false }
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { pause(); quiet() }
  })
  window.addEventListener('pagehide', quiet)
  calm.addEventListener('change', pause)
  dialog.addEventListener('close', () => {
    // A shared link can reopen the same dialog before its queued close event.
    if (dialog.open) return
    pause()
    quiet()
    observer.disconnect()
    name.value = manual.value = ''
  })

  return hash => {
    pause()
    quiet()
    name.value = recipient(hash)
    note.textContent = ''
    manual.hidden = true
    find('details').open = false
    dialog.removeAttribute('data-wait')
    set(0)
    reflect()
    observer.observe(canvas)
    dialog.scrollTop = 0
  }
}

async function printMorning(draw, time, [title, text]) {
  const [{ savePNG }, { postmark }] = await Promise.all([import('./paper.js'), import('./postcard-print.js')])
  await document.fonts.ready
  const picture = document.createElement('canvas')
  picture.width = 1920
  picture.height = 1184
  draw(picture, time)
  const sheet = document.createElement('canvas')
  sheet.width = 2048
  sheet.height = 1540
  const c = sheet.getContext('2d')
  c.fillStyle = '#fff9ea'
  c.fillRect(0,0,sheet.width,sheet.height)
  c.drawImage(picture,64,64)
  c.textBaseline = 'middle'
  c.fillStyle = '#173854'
  const font = '"Songti SC", STSong, "Noto Serif CJK SC", SimSun, serif'
  c.font = '800 67px ' + font
  c.fillText(title, 84, 1355, 1180)
  c.font = '550 46px ' + font
  c.fillText(text, 84, 1448, 1180)
  c.fillStyle = '#b83e2f'
  c.font = '900 42px Nunito, sans-serif'
  c.textAlign = 'right'
  c.fillText('SealParadise', 1583, 1394)
  const date = new Date().toLocaleDateString('zh-CN', {year:'numeric', month:'2-digit', day:'2-digit'}).replaceAll('/','.')
  postmark(c, '海风岬', date, 1730, 1394, 2.07)
  await savePNG(sheet, '海风岬的清晨-' + date)
}
