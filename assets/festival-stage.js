import { festivalScene } from './festival-art.js'

const riddles = [
  ['白天躲起来，夜里照海面。有时像小船，有时像圆盘。', '月亮', '抬头望望，今晚它正好是圆的。'],
  ['红纸糊肚皮，里面藏颗星。风来摇摇头，挂在屋檐下。', '灯笼', '抬头看看屋檐下，什么东西在发光？'],
  ['白白胖胖水里游，肚子里面藏黑豆。轻轻咬一口，甜到心里头。', '汤圆', '再看看小海豹手里端着的那一碗。']
]

function fireworks(stage, event, step) {
  const bounds = stage.getBoundingClientRect()
  const x = event ? event.clientX - bounds.left : bounds.width * [.29, .6, .37][step]
  const y = event ? event.clientY - bounds.top : bounds.height * [.39, .32, .43][step]
  const radius = bounds.width * .17
  for (let i = 0; i < 36; i++) {
    const mote = document.createElement('i')
    mote.className = 'fest-mote'
    mote.style.left = x + 'px'
    mote.style.top = y + 'px'
    mote.style.color = ['#fff5b1', '#f9aada', '#acffff'][(step + i % 2) % 3]
    stage.append(mote)
    const distance = radius * (i % 2 ? 1 : .62)
    const dx = distance * Math.cos(i * Math.PI / 18)
    const dy = distance * Math.sin(i * Math.PI / 18)
    const frames = Array.from({ length: 16 }, (_, j) => {
      const t = j / 15
      const r = 1 - (1 - t) ** 3
      const fall = radius * t * t * .66
      return { transform: `translate(${r * dx}px,${r * dy + fall}px) scale(${1 - t * .83})`, opacity: 1 - t ** 3 }
    })
    mote.animate(frames, { duration: 820 + 300 * Math.random() }).onfinish = () => mote.remove()
  }
}

// Coordinates refer to the 600 × 336 drawing. The caption button is also
// a keyboard alternative to aiming at an object or holding a pointer down.
const targets = {
  kids: [[102, 125, '爱心泡泡'], [303, 78, '星星泡泡'], [483, 151, '小花泡泡']],
  qixi: [[142, 87, '左岸的星星'], [458, 87, '右岸的星星']],
  national: [[100, 168, '左边的画片'], [500, 168, '右边的画片']]
}

export function play(game, { id, hint, action }, attempt, finish) {
  const stage = game.querySelector('.festival-stage')
  const controls = game.querySelector('.festival-controls')
  const line = game.querySelector('.festival-line')
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const controller = new AbortController()
  const listen = (node, type, fn) => node.addEventListener(type, fn, { signal: controller.signal })
  const spots = targets[id]
  const goal = spots ? spots.length : id === 'spring' ? 1 : 3
  const touched = new Set()
  let progress = 0
  let timer

  function stop() {
    clearInterval(timer)
    stage.classList.remove('watering')
  }
  function dispose() {
    stop()
    controller.abort()
    for (const mote of stage.querySelectorAll('.fest-mote')) {
      for (const animation of mote.getAnimations()) animation.cancel()
      mote.remove()
    }
  }

  stage.className = 'festival-stage'
  stage.style.removeProperty('--moon')
  stage.dataset.progress = 0
  game.dataset.story = id
  stage.innerHTML = festivalScene(id)
  line.textContent = hint
  controls.replaceChildren()
  const makeButton = (parent, label, type, trigger) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = type
    button.textContent = label
    parent.append(button)
    listen(button, 'click', trigger)
    return button
  }

  function complete() {
    stop()
    stage.classList.add('complete')
    for (const target of stage.querySelectorAll('button')) target.disabled = true
    controller.abort()
    finish()
  }

  if (id === 'lantern') {
    const [question, answer, clue] = riddles[attempt % riddles.length]
    line.textContent = question
    for (const label of ['灯笼', '汤圆', '月亮']) {
      const choice = makeButton(controls, label, 'fest-choice', () => {
        if (label === answer) return complete()
        line.textContent = clue
        choice.classList.add('tried')
      })
    }
    return dispose
  }

  if (id === 'moon') {
    const slider = document.createElement('input')
    slider.type = 'range'
    slider.min = 0
    slider.max = 100
    slider.value = 0
    slider.setAttribute('aria-label', action)
    controls.append(slider)
    const turn = value => {
      slider.value = value
      const shade = Math.round(Number(slider.value) * 1.76)
      stage.style.setProperty('--moon', -shade + 'px')
      if (Number(slider.value) === 100) complete()
    }
    listen(slider, 'input', () => turn(slider.value))
    listen(stage, 'click', () => turn(Number(slider.value) + 25))
    return dispose
  }

  let held = false
  const button = makeButton(controls, action, 'fest-action', event => {
    // A long press also generates a click on release. Count its ticks only.
    if (!held || !event.detail) advance()
    held = false
  })
  const counter = document.createElement('span')
  if (goal > 1) button.append(counter)
  function update() {
    stage.dataset.progress = progress
    counter.textContent = `${progress} / ${goal}`
  }
  function advance(index, event) {
    if (progress === goal) return
    if (spots) {
      index ??= spots.findIndex((_, i) => !touched.has(i))
      if (touched.has(index)) return
      touched.add(index)
      stage.classList.add('picked-' + index)
      stage.querySelectorAll('button')[index].setAttribute('aria-pressed', 'true')
    }
    if (!calm.matches && stage.animate) {
      if (id === 'newyear') fireworks(stage, event, progress)
      if (id === 'dragon') stage.querySelector('.fest-oar').animate([
        { transform: 'rotate(-30deg)' }, { transform: 'rotate(36deg)' }, { transform: 'none' }
      ], { duration: 420, easing: 'ease-out' })
    }
    progress++
    update()
    if (progress === goal) complete()
  }

  if (spots) {
    spots.forEach(([x, y, name], i) => {
      const spot = makeButton(stage, '', 'fest-hotspot', () => advance(i))
      spot.style.left = x / 6 + '%'
      spot.style.top = y / 3.36 + '%'
      spot.setAttribute('aria-label', name)
      spot.setAttribute('aria-pressed', 'false')
    })
  } else {
    listen(stage, 'click', e => advance(null, e))
  }
  if (id === 'tree') {
    listen(button, 'pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return
      stop()
      held = false
      button.setPointerCapture(event.pointerId)
      stage.classList.add('watering')
      timer = setInterval(() => { held = true; advance() }, 360)
    })
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(button, type, stop)
    listen(window, 'blur', stop)
  }
  update()
  return dispose
}
