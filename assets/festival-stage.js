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

// Fetch just the book opened by the reader. A scene describes its own
// clickable objects, so their coordinates stay with the drawing.
export async function prepare(book, id, attempt = 0) {
  if (book === 'terms') return (await import('./festival-terms.js')).story(id, attempt)
  if (book === 'seasons') return (await import('./festival-seasons.js')).story(id, attempt)
  if (book === 'letters') return (await import('./festival-letters.js')).story(id, attempt)
  if (book === 'wonders') return (await import('./festival-wonders.js')).story(id, attempt)
  const { festivalScene } = await import('./festival-art.js')
  const story = { art: festivalScene(id), spots: targets[id], goal: id === 'spring' ? 1 : 3,
    slide: id === 'moon', hold: id === 'tree' }
  if (id === 'lantern') {
    const [question, answer, clue] = riddles[attempt % riddles.length]
    story.choices = ['灯笼', '汤圆', '月亮']
    Object.assign(story, { question, answer, clue })
  }
  return story
}

export function play(game, { id, hint, action }, story, finish) {
  const stage = game.querySelector('.festival-stage')
  const controls = game.querySelector('.festival-controls')
  const line = game.querySelector('.festival-line')
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const controller = new AbortController()
  const listen = (node, type, fn) => node.addEventListener(type, fn, { signal: controller.signal })
  const { spots, choices, correct } = story
  const goal = correct != null ? 1 : spots?.length ?? story.goal ?? 3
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

  // Escape can dismiss the dialog while the pointer is still captured.
  // Cancel now, before the release click and the queued close event.
  listen(game.closest('dialog'), 'cancel', dispose)
  stage.className = 'festival-stage'
  stage.style.removeProperty('--moon')
  stage.style.removeProperty('--travel')
  stage.dataset.progress = 0
  game.dataset.story = id
  stage.innerHTML = story.art
  line.textContent = story.question || hint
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

  if (choices) {
    stage.classList.add('choose')
    for (const [i, label] of choices.entries()) {
      const choice = makeButton(controls, label, 'fest-choice', () => {
        if (!story.answer || label === story.answer) {
          stage.classList.add('picked-' + i)
          return complete()
        }
        line.textContent = story.clue
        choice.classList.add('tried')
      })
    }
    return dispose
  }

  if (story.slide) {
    const slider = document.createElement('input')
    const target = story.stopAt ?? 100
    slider.type = 'range'
    slider.min = 0
    slider.max = 100
    slider.value = 0
    if (story.stopAt) {
      slider.step = 5
      slider.className = 'balance'
      slider.style.setProperty('--target', target + '%')
    }
    slider.setAttribute('aria-label', action)
    controls.append(slider)
    const turn = (value, release = true) => {
      slider.value = value
      if (story.stopAt && release && Math.abs(Number(slider.value) - target) <= 5) slider.value = target
      if (id === 'moon') stage.style.setProperty('--moon', -Math.round(Number(slider.value) * 1.76) + 'px')
      else stage.style.setProperty('--travel', Number(slider.value) / 100)
      if (Number(slider.value) === target && (release || !story.stopAt)) complete()
      else if (story.stopAt && release) line.textContent = Number(slider.value) > target ? story.clue : hint
    }
    listen(slider, 'input', () => turn(slider.value, false))
    if (story.stopAt) listen(slider, 'change', () => turn(slider.value))
    listen(stage, 'click', () => {
      const n = Number(slider.value)
      const step = target === 80 ? 20 : 25
      turn(n < target ? Math.min(n + step, target) : target)
    })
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
      index ??= correct ?? spots.findIndex((_, i) => !touched.has(i))
      if (correct != null && index !== correct) {
        line.textContent = story.clue
        stage.classList.add('miss-' + index)
        return
      }
      if (touched.has(index)) return
      if (story.inOrder && index !== progress) {
        line.textContent = '下一步，找找「' + spots[progress][2] + '」。'
        return
      }
      if (story.inOrder) line.textContent = hint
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
    stage.classList.add('step-' + progress)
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
    if (story.wipe) {
      stage.classList.add('wipe')
      const rub = event => {
        const rect = stage.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width * 600
        const y = (event.clientY - rect.top) / rect.height * 336
        spots.forEach(([cx, cy], i) => {
          if (Math.hypot(x - cx, y - cy) < 75) advance(i)
        })
      }
      listen(stage, 'pointerdown', event => {
        if (event.button !== 0 || !event.isPrimary) return
        stage.setPointerCapture(event.pointerId)
        rub(event)
      })
      listen(stage, 'pointermove', event => {
        if (stage.hasPointerCapture(event.pointerId)) rub(event)
      })
    }
  } else {
    listen(stage, 'click', e => advance(null, e))
  }
  if (story.hold) {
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
