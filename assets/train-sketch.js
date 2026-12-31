// This module loads only for a drawing or an incoming drawing link.
import { finger, fog, width, height } from './mist.js'

// Two bytes per point on a 250 × 150 grid. 255 lifts the finger.
// Limit both the URL and the work a received drawing can ask us to do.
const columns = 250, rows = 150
const maxPoints = 600, maxLines = 40
const count = lines => lines.reduce((n, line) => n + line.length, 0)
const fits = lines => lines.length <= maxLines && count(lines) <= maxPoints
const grid = ([x, y]) => [Math.round(x * columns / width), Math.round(y * rows / height)]

export function encode(lines) {
  if (!lines.length || !fits(lines)) throw Error('画笺长度有误')
  const bytes = lines.map(line => String.fromCharCode(...line.flat())).join('\xff')
  return 'v1-' + btoa(bytes).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

export function decode(code) {
  if (!/^v1-[\w-]{3,1652}$/.test(code)) return
  try {
    const bytes = atob(code.slice(3).replaceAll('-', '+').replaceAll('_', '/'))
    const lines = []
    for (const part of bytes.split('\xff')) {
      if (!part || part.length % 2) return
      const line = []
      for (let i = 0; i < part.length; i += 2) {
        const x = part.charCodeAt(i), y = part.charCodeAt(i + 1)
        if (x > columns || y > rows) return
        line.push([x, y])
      }
      lines.push(line)
    }
    if (fits(lines) && encode(lines) === code) return lines
  } catch { /* A truncated or damaged link is still a trip to the station. */ }
}

const motifs = {
  heart: ['M189 61C174 51 151 25 170 19Q182 14 189 30Q202 9 213 21C228 34 205 52 189 61Z'],
  fish: ['M149 106Q171 79 197 103L211 93Q207 106 213 118L197 111Q173 134 149 106Z',
    'M163 104h1', 'M152 87q2-6 7-2q2 7-6 5Z'],
  seal: ['M23 97C27 63 31 31 74 31C108 31 119 64 119 96',
    'M41 68q5-8 11 0', 'M85 68q5-8 11 0', 'M65 73l5 4 5-4Z',
    'M55 81q9 8 15-4q4 12 14 4', 'M43 77l-18-3', 'M44 82l-17 4', 'M95 77l17-4', 'M95 82l17 4',
    'M25 96Q7 73 10 92Q18 111 35 101Q48 95 61 103T91 103Q101 99 113 102Q138 107 135 86Q129 78 118 97',
    'M35 117q11-5 24 0t26 0t23 0']
}

function trace(name) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  return motifs[name].map(d => {
    path.setAttribute('d', d)
    const length = path.getTotalLength()
    const steps = Math.ceil(length / 4)
    return Array.from({ length: steps + 1 }, (_, i) => {
      const p = path.getPointAtLength(i / steps * length)
      return [Math.round(p.x), Math.round(p.y)]
    })
  })
}

// Recreate the wet edge as a single path, so overlapping strokes remain clear.
function paint(ctx, lines, until = Infinity) {
  fog(ctx)
  ctx.save()
  ctx.scale(width / columns, height / rows)
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.beginPath()
  for (const line of lines) {
    ctx.moveTo(...line[0])
    for (const point of line) {
      if (until-- <= 0) break
      ctx.lineTo(...point)
    }
    if (until <= 0) break
  }
  ctx.lineWidth = 7
  ctx.strokeStyle = '#194661bf'
  ctx.stroke()
  ctx.globalCompositeOperation = 'destination-out'
  ctx.lineWidth = 5
  ctx.strokeStyle = '#fff'
  ctx.stroke()
  ctx.restore()
}

export function sketchbook(dialog, save) {
  const one = selector => dialog.querySelector(selector)
  const canvas = one('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) throw Error('画板不可用')
  const message = one('.mist-hint')
  const play = one('[data-play]')
  const copy = one('[data-copy]')
  const erase = one('[data-erase]')
  const undo = one('[data-undo]')
  const saveButton = one('[data-save]')
  const url = one('input')
  const invitation = '在雾上画一笔，或点一个图案。'
  const full = '画笺装满了，撤销一笔就能继续画。'
  const drafts = new Map()
  let station, groups, stroke, animation, revision = 0

  function show(hint = '') {
    revision++
    cancelAnimationFrame(animation)
    animation = null
    paint(ctx, groups.flat())
    url.hidden = true
    url.value = ''
    message.textContent = hint || (groups.length ? '朋友打开链接，能看见你画的每一笔。' : invitation)
    play.disabled = undo.disabled = erase.disabled = copy.disabled = !groups.length
    for (const button of dialog.querySelectorAll('[data-shape]')) {
      button.disabled = groups.some(group => group.name === button.dataset.shape)
    }
  }

  function add(lines) {
    if (!fits([...groups.flat(), ...lines])) {
      message.textContent = full
      return false
    }
    groups.push(lines)
    show()
    return true
  }

  finger(canvas, point => {
    const line = [grid(point)]
    if (add([line])) stroke = line
  }, point => {
    if (!stroke || stroke !== groups.at(-1)?.[0]) return
    const [x, y] = grid(point)
    const [a, b] = stroke.at(-1)
    if (Math.hypot(x - a, y - b) < 1.6) return
    if (count(groups.flat()) >= maxPoints) {
      message.textContent = full
      stroke = null
      return
    }
    stroke.push([x, y])
    paint(ctx, groups.flat())
  }, () => { stroke = null })

  function replay() {
    cancelAnimationFrame(animation)
    const lines = groups.flat()
    const total = count(lines)
    const start = performance.now()
    const duration = Math.min(3800, 550 + total * 11)
    function frame(time) {
      const progress = Math.max(0, Math.min(1, (time - start) / duration))
      paint(ctx, lines, Math.ceil(total * progress))
      if (progress < 1) animation = requestAnimationFrame(frame)
      else animation = null
    }
    animation = requestAnimationFrame(frame)
  }

  for (const button of dialog.querySelectorAll('[data-shape]')) {
    button.addEventListener('click', () => {
      const lines = trace(button.dataset.shape)
      lines.name = button.dataset.shape
      add(lines)
    })
  }
  play.addEventListener('click', replay)
  undo.addEventListener('click', () => { groups.pop(); show() })
  erase.addEventListener('click', () => { groups.length = 0; show() })
  saveButton.addEventListener('click', () => {
    // A held finger can extend the last stroke while the QR code loads.
    const lines = groups.flat().map(line => line.slice())
    save(saveButton, message, lines.length ? pen => paint(pen, lines) : null)
  })
  copy.addEventListener('click', async () => {
    // Permission prompts can outlive a drawing, even the dialog itself.
    const draft = revision
    const link = location.origin + '/train/#mist=' + station + '.' + encode(groups.flat())
    try {
      await navigator.clipboard.writeText(link)
      if (draft === revision) message.textContent = '已复制画笺链接，等朋友上车吧。'
    } catch {
      if (draft !== revision) return
      url.value = link
      url.hidden = false
      url.select()
      message.textContent = '请复制下方的画笺链接。'
    }
  })
  dialog.addEventListener('close', () => {
    if (dialog.open) return
    revision++
    cancelAnimationFrame(animation)
    stroke = null
    url.value = ''
  })

  return {
    open({ station: id, name, alt }, code) {
      const received = code && decode(code)
      station = id
      if (received) groups = [received]
      else {
        if (!drafts.has(id)) drafts.set(id, [])
        groups = drafts.get(id)
      }
      one('#mist-title').textContent = name + (received ? ' · 有人给你留了幅画' : ' · 雾窗留画')
      one('.rail-view').setAttribute('aria-label', alt)
      one('.rail-view use').setAttribute('href', '#rail-view-' + station)
      dialog.showModal()
      show(received ? '可以重放每一笔，也可以添一笔再分享。' : code ? '画笺没能读出来。试着画一张新的吧。' : '')
      if (received && !matchMedia('(prefers-reduced-motion: reduce)').matches) replay()
    }
  }
}
