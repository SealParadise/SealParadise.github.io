const root = document.documentElement
const meadow = document.querySelector('.meadow')
const pat = meadow.querySelector('.pat')
const flowers = [...pat.querySelectorAll('.bloom')]
const greeting = document.querySelector('.introduction p')
const poem = greeting.textContent
const lines = [poem, ...JSON.parse(meadow.dataset.daisies)]
const labels = ['摸摸小海豹的头', '再摸一下，给小海豹添朵花', '再摸一下，编好花环', '摘下花环，重新摸摸头']
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const gift = new Image()
gift.alt = ''
gift.className = 'gift'
let count = root.hasAttribute('data-daisy') ? flowers.length : 0
let timer
let flight

function draw() {
  flowers.forEach((flower, i) => flower.classList.toggle('open', i < count))
  if (count) pat.dataset.flowers = count
  else delete pat.dataset.flowers
  pat.setAttribute('aria-label', labels[count])
}

function particle(kind, x, y) {
  const node = document.createElement('i')
  node.className = kind
  node.setAttribute('aria-hidden', 'true')
  node.style.left = x + 'px'
  node.style.top = y + 'px'
  return node
}

function land() {
  if (!flight) return
  flight.onfinish = null
  flight.cancel()
  gift.remove()
  flight = null
  root.dataset.daisy = ''
}

function settle() {
  land()
  for (const speck of meadow.querySelectorAll('.pat-heart, .wind-petal')) {
    for (const animation of speck.getAnimations()) animation.cancel()
    speck.remove()
  }
}

function flutter() {
  if (calm.matches || !pat.animate) return
  const butterfly = pat.querySelector('.visitor')
  if (butterfly.getAnimations().length) return
  butterfly.animate([
    { transform: 'none' }, { transform: 'translate(9px, -67px) rotate(-21deg)' },
    { transform: 'translate(-23px, -45px) rotate(12deg)' }, { transform: 'none' }
  ], { duration: 1280, easing: 'ease-in-out' })
  pat.querySelector('.wings').animate([
    { transform: 'scaleX(.84)' }, { transform: 'scaleX(.32)' }, { transform: 'scaleX(.84)' }
  ], { duration: 320, iterations: 4, easing: 'ease-in-out' })
}

// The wind carries the petals to the left as they fall.
function breeze() {
  const box = pat.getBoundingClientRect(), coast = meadow.getBoundingClientRect()
  const width = box.width
  const x = box.left - coast.left + width * .37
  const y = box.top - coast.top + width * .2
  const full = count === flowers.length
  if (full) {
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24 + Math.random() * .025) * Math.PI * 2
      const distance = width * (.48 + .62 * Math.random())
      const dx = distance * Math.cos(angle)
      const dy = distance * Math.sin(angle) * .54 - width * .4
      const spin = 180 + 340 * Math.random()
      const leaf = particle('wind-petal', x, y)
      leaf.style.setProperty('--petal', ['#ffcf47', '#fffbe4', '#fc9184', '#93cafa'][i % 4])
      meadow.append(leaf)
      const frames = Array.from({ length: 22 }, (_, j) => {
        const t = j / 21
        const u = dx * (2 * t - t * t) - width * .48 * t * t
        const v = dy * 2 * t + width * 1.2 * t * t
        return { transform: `translate(${u}px,${v}px) rotate(${spin * t}deg) scaleX(${Math.cos(t * 9)})`, opacity: Math.min(1, 4 * (1 - t)) }
      })
      leaf.animate(frames, { duration: 1250 + Math.random() * 680, delay: Math.random() * 180, fill: 'backwards' }).onfinish = () => leaf.remove()
    }
  }
  const heart = particle('pat-heart', x + width * .39, y - width * .07)
  meadow.append(heart)
  heart.animate([
    { opacity: 0, transform: 'scale(.15)' },
    { opacity: 1, transform: 'translateY(-100%) scale(1.15)', offset: .3 },
    { opacity: .96, transform: 'translate(-45%, -205%) scale(1)' },
    { opacity: 0, transform: 'translate(35%, -345%) scale(.7)' }
  ], 1080).onfinish = () => heart.remove()
  if (full) sendFlower(box.left + width * .28, box.top + width * .18)
}

function sendFlower(x, y) {
  const brand = document.querySelector('.brand').getBoundingClientRect()
  const size = brand.height * .46
  const dx = brand.left + 2 + size / 2 - x
  const dy = brand.top + brand.height * .14 - y
  gift.style.left = x + 'px'
  gift.style.top = y + 'px'
  document.body.append(gift)
  const scale = size / gift.offsetWidth
  flight = gift.animate([
    { opacity: 0, transform: 'rotate(-30deg) scale(.3)' },
    { opacity: 1, transform: `translate(${dx * .12}px, ${dy * .42}px) rotate(20deg) scale(1.15)`, offset: .22 },
    { transform: `translate(${dx * .64}px, ${dy * .74}px) rotate(132deg) scale(1)`, offset: .61 },
    { transform: `translate(${dx}px, ${dy}px) rotate(360deg) scale(${scale})` }
  ], { duration: 1320, delay: 240, easing: 'ease-in-out', fill: 'both' })
  flight.onfinish = land
}

function pet(next) {
  settle()
  count = next
  draw()
  const animate = !calm.matches && typeof pat.animate === 'function'
  root.toggleAttribute('data-daisy', count === flowers.length && !animate)
  try {
    if (count === flowers.length) sessionStorage.setItem('seal.daisy', '1')
    else sessionStorage.removeItem('seal.daisy')
  } catch { /* Keep the flower until this page closes. */ }
  clearTimeout(timer)
  greeting.textContent = lines[count]
  if (count) {
    timer = setTimeout(() => { greeting.textContent = poem }, 6400)
    if (animate) breeze()
  }
}

function rest() {
  clearTimeout(timer)
  greeting.textContent = poem
  settle()
}

function followTheme() {
  meadow.hidden = root.dataset.theme !== 'light'
  // Let the tiny badge load with the daytime scene, before its flight begins.
  if (!meadow.hidden && !gift.src) gift.src = '/assets/art/daisy.svg'
  if (meadow.hidden) {
    const url = new URL(location.href)
    if (url.searchParams.has('daisy')) {
      url.searchParams.delete('daisy')
      history.replaceState(history.state, '', url)
    }
    rest()
  }
  draw()
}

pat.addEventListener('pointerenter', flutter)
pat.addEventListener('focus', () => { if (pat.matches(':focus-visible')) flutter() })
pat.addEventListener('click', () => pet((count + 1) % (flowers.length + 1)))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.isComposing && !meadow.hidden && count &&
      !document.querySelector('dialog[open], #navigation.open')) pet(0)
}, true)
new MutationObserver(followTheme).observe(root, { attributeFilter: ['data-theme'] })
calm.addEventListener('change', () => {
  for (const animation of pat.getAnimations({ subtree: true })) animation.cancel()
  settle()
})
window.addEventListener('resize', settle)
window.addEventListener('scroll', land, { passive: true })
window.addEventListener('pagehide', rest)
window.addEventListener('pageshow', event => {
  if (!event.persisted) return
  // Another visit to the coast in the same tab may have changed the crown.
  if (root.hasAttribute('data-daisy')) count = flowers.length
  else if (count === flowers.length) count = 0
  draw()
})
followTheme()
