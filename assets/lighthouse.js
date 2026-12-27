const coast = document.querySelector('.coast')
const find = selector => coast.querySelector(selector)
const lights = find('.lighthouse')
const signal = find('.signal')
const dismiss = find('.signal-close')
const lamp = find('.lamp')
const boat = find('.boat')
const letter = find('.night-letter')
const stars = find('.night-stars')
const wishes = JSON.parse(lights.dataset.letters)
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const active = new Set()
let turn = 0

// No image requests or drawing loop. Make the sky once on the first night.
function decorate() {
  const sky = find('.night-sky')
  if (sky.childElementCount) return
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 100, y = Math.random() * 100
    if (x < 52 && y > 26) continue
    const point = document.createElement('i')
    point.style.left = x + '%'
    point.style.top = y + '%'
    point.style.setProperty('--size', (1 + Math.random() * 1.5) + 'px')
    point.style.setProperty('--offset', -Math.random() * 4 + 's')
    sky.append(point)
  }
  const group = find('.star-points')
  for (const line of stars.querySelectorAll('polyline')) {
    for (const { x, y } of Array.from(line.points)) {
      const bright = group.childElementCount % 4 === 3
      const point = document.createElementNS(group.namespaceURI, bright ? 'path' : 'circle')
      point.setAttribute('transform', 'translate(' + x + ' ' + y + ')')
      if (bright) point.setAttribute('d', 'M0 -6 1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z')
      else point.setAttribute('r', '2')
      group.append(point)
    }
  }
}

function animate(node, frames, duration, delay = 0) {
  const animation = node.animate(frames, { duration, delay, easing: 'ease-in-out', fill: 'backwards' })
  active.add(animation)
  animation.onfinish = () => active.delete(animation)
  return animation
}

function settle() {
  for (const animation of active) animation.cancel()
  active.clear()
  for (const dot of lights.querySelectorAll('.signal-mote')) dot.remove()
}

function appear(node, delay) {
  animate(node, [{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }], 440, delay)
}

function center(node) {
  const box = node.getBoundingClientRect()
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
}

// Use the actual locations of the lamp, the sail and the constellation.
// The narrow and wide versions of the same coast have different horizons.
function fly(from, to, bend, delay) {
  const origin = lights.getBoundingClientRect()
  const frames = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24
    const x = from.x - origin.left + (to.x - from.x) * t
    const y = from.y - origin.top + (to.y - from.y) * t - 4 * bend * t * (1 - t)
    return { transform: 'translate(' + x + 'px,' + y + 'px)', opacity: Math.min(1, 8 * t, 8 - 8 * t) }
  })
  for (let i = 0; i < 9; i++) {
    const dot = document.createElement('i')
    dot.className = 'signal-mote'
    dot.style.setProperty('--size', (i ? 4 - i * .35 : 6) + 'px')
    lights.append(dot)
    animate(dot, frames, 650, delay + i * 19).addEventListener('finish', () => dot.remove())
  }
}

function flash() {
  const start = center(lamp), end = center(boat)
  const angle = -Math.atan2(end.y - start.y, start.x - end.x)
  const aim = 'rotate(' + angle + 'rad)'
  animate(lamp, [
    { opacity: .47, scale: 1 }, { opacity: 1, scale: 1.8 },
    { opacity: .65, scale: 1.3 }, { opacity: 1, scale: 1.6 }, { opacity: .47, scale: 1 }
  ], 1440)
  animate(find('.beam'), [
    { opacity: 0, transform: 'none' }, { opacity: .86, transform: aim }, { opacity: 0, transform: aim }
  ], 1190)
  fly(start, end, 12, 130)
  animate(boat, [
    { opacity: 0, scale: .65 }, { opacity: 1, scale: 1.8 },
    { opacity: .36, scale: .78 }, { opacity: 1, scale: 1.25 }, { opacity: 1, scale: 1 }
  ], 1050, 680)
  animate(find('.reflection'), [{ opacity: 0 }, { opacity: .8 }], 650, 670)
  appear(letter, 480)
  appear(signal, 920)
}

function lightStars() {
  fly(center(boat), center(find('.seal-stars')), 40, 0)
  animate(boat, [{ opacity: 1 }, { opacity: 1, scale: 1.8 }, { opacity: .55, scale: 1 }], 700)
  Array.from(find('.star-lines').children).forEach((line, i) => {
    const length = line.getTotalLength()
    animate(line, [
      { strokeDasharray: String(length), strokeDashoffset: length, opacity: 0 },
      { strokeDasharray: String(length), strokeDashoffset: 0, opacity: 1 }
    ], 720, 420 + i * 76)
  })
  Array.from(find('.star-points').children).forEach((star, i) => {
    animate(star, [{ opacity: 0 }, { opacity: 1 }], 400, 420 + i * 13)
  })
  appear(find('.star-heart'), 1040)
  appear(find('.night-stars p'), 1000)
  appear(signal, 1320)
}

function show(state) {
  settle()
  const replying = state === 'reply'
  if (state) coast.dataset.signal = state
  else delete coast.dataset.signal
  if (replying) {
    const [salute, note] = wishes[turn]
    turn = (turn + 1) % wishes.length
    find('.night-letter strong').textContent = salute
    find('.night-letter p').textContent = note
  }
  letter.hidden = !replying
  stars.hidden = state !== 'stars'
  dismiss.hidden = !state
  find('.signal-bubble span').textContent = replying ? '回个晚安' : state ? '再闪一下' : '点亮灯塔'
  signal.setAttribute('aria-label', replying ? '回个晚安，让小船捎去问候' : state ? '再闪一下，读另一封回信' : '点亮灯塔，向海上打个招呼')
  if (state && !calm.matches && signal.animate) {
    if (replying) flash()
    else lightStars()
  }
}

function closeStory() {
  show('')
  signal.focus({ preventScroll: true })
}

function followTheme() {
  lights.hidden = document.documentElement.dataset.theme !== 'dark'
  if (!lights.hidden) decorate()
  else {
    const url = new URL(location.href)
    if (url.searchParams.has('lighthouse')) {
      url.searchParams.delete('lighthouse')
      history.replaceState(history.state, '', url)
    }
  }
  show('')
}

signal.addEventListener('click', () => show(coast.dataset.signal === 'reply' ? 'stars' : 'reply'))
dismiss.addEventListener('click', closeStory)
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.isComposing || !coast.dataset.signal) return
  if (!document.querySelector('dialog[open], #navigation.open')) closeStory()
}, true)
new MutationObserver(followTheme).observe(document.documentElement, { attributeFilter: ['data-theme'] })
calm.addEventListener('change', settle)
window.addEventListener('resize', settle)
followTheme()
