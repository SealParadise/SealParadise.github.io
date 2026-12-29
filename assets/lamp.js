const normal = 'plain normal system'
const papers = { plain: '原色', pine: '松花', spring: '春水' }

// Pin a nearby text block while a new type size changes the height of everything above it.
function setReading(choice) {
  const article = document.querySelector('.reader')
  const body = article.querySelector('.prose')
  const bar = document.querySelector('.site-header').getBoundingClientRect().bottom
  const line = bar + 38
  const here = body.getBoundingClientRect()
  let anchor, top, fraction = 0
  if (here.top <= line && here.bottom > line) {
    const blocks = body.children
    let lo = 0, hi = blocks.length
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (blocks[mid].getBoundingClientRect().top <= line) lo = mid + 1
      else hi = mid
    }
    anchor = blocks[Math.max(0, lo - 1)]
    const bounds = anchor?.getBoundingClientRect()
    if (bounds) {
      top = bounds.top >= bar ? bounds.top : Math.min(line, bounds.bottom)
      if (bounds.height) fraction = (top - bounds.top) / bounds.height
    }
  }
  if (choice === normal) delete article.dataset.reading
  else article.dataset.reading = choice
  if (anchor) {
    const bounds = anchor.getBoundingClientRect()
    window.scrollBy({ top: bounds.top + bounds.height * fraction - top, behavior: 'instant' })
  }
}

const illustration = `<svg viewBox="0 0 176 150" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="89" cy="136" rx="77" ry="6" fill="var(--lamp-line)" opacity=".13"/>
  <circle cx="112" cy="68" r="58" fill="var(--glow)" opacity=".42"/>
  <g stroke="#654434" stroke-width="2.3">
    <path d="M134 41v79m-14 4c0-10 28-10 28 0v4h-28Z" fill="#ce865a"/>
    <path d="M134 48v68" stroke-width="5" stroke="#a2694c"/>
    <path d="M132 50v65" stroke="#f5be89"/>
    <circle cx="134" cy="17" r="4" fill="#edbc71"/>
    <circle cx="134" cy="51" r="9" fill="#ffed9c"/>
    <path d="M113 20q21-6 42 0l13 34q-34-6-68 0Z" fill="var(--shade)"/>
    <path d="M113 28q22-6 42 0m-34-9-8 29" stroke="#fff" stroke-opacity=".5"/>
    <g class="pull-cord">
      <path d="M157 54v26" stroke-width="1.6"/>
      <circle cx="157" cy="82" r="3.6" fill="#f5b84d"/>
    </g>
    <path d="M109 131H18q-5-4 0-9h91Z" fill="#d57a57"/>
    <path d="M151 132h-49v-10h49Z" fill="#cc754e"/>
  </g>
  <g stroke="#30516a" stroke-width="2.4">
    <path d="M26 121C33 105 22 93 29 71Q37 44 66 44C98 44 111 68 107 95C106 102 113 113 112 121Z" fill="#faffff"/>
    <path d="M30 122Q34 114 32 102Q51 116 80 108L96 122Z" fill="#d3ecf4" stroke="none"/>
    <path d="M29 88 16 85m12 9-15 2m94-8 12-3m-12 9 14 2"/>
    <path d="M53 79q3-9 9 0m24 0q4-9 9 0"/>
    <ellipse cx="46" cy="88" rx="7" ry="4" fill="#ffbaa9" stroke="none"/>
    <ellipse cx="98" cy="88" rx="6" ry="4" fill="#ffbaa9" stroke="none"/>
    <path d="M70 84q5-3 10 0l-5 4Z" fill="#30516a"/>
    <path d="M75 87q-2 7-7 3m7-3q2 7 7 3"/>
    <path d="M35 103q21-2 39 6 17-8 39-6l9 20H31Z" fill="var(--shade)"/>
    <path d="M39 98q18-1 35 8 17-9 35-8l9 22q-27-3-44 4-17-7-44-4Z" fill="#fff7dc"/>
    <path d="M74 108v14m7-10 16-5m-14 9 17-4m-35 0-16-5m13 9-17-4" stroke="#b48b60" stroke-width="1.5"/>
    <path d="M33 99c1 6-10 11-10 17q0 10 14 2l10-10m58-9q17 6 17 14 0 13-22-5" fill="#faffff"/>
  </g>
  <path d="M22 28q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M75 19q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6" fill="#e6a740"/>
</svg>`

function options(name, label, values) {
  return `<fieldset><legend>${label}</legend><div>${Object.entries(values).map(([id, title]) =>
    `<label><input type="radio" name="${name}" value="${id}"><span>${title}</span></label>`).join('')}</div></fieldset>`
}

export function light(source) {
  const dialog = document.createElement('dialog')
  dialog.className = 'lamp'
  dialog.setAttribute('aria-labelledby', 'lamp-title')
  dialog.innerHTML = `<div class="lamp-paper">
    <div class="lamp-head">
      <h2 id="lamp-title" tabindex="-1" autofocus>海边书灯</h2>
      <button class="icon-button" type="button" aria-label="关闭书灯设置" data-close>
        <svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#close"></use></svg>
      </button>
    </div>
    <div class="lamp-sample">
      <p class="prose"></p>
      <button type="button" class="change-paper" title="拉灯绳，换纸色" aria-label="拉灯绳，换一种纸色">${illustration}</button>
    </div>
    <form>
      ${options('paper', '纸色', papers)}
      ${options('fontSize', '字号', { normal: '标准', larger: '稍大', big: '大字' })}
      ${options('face', '字体', { system: '系统字体', song: '宋体' })}
      <p class="lamp-tip" role="status">长文共用这盏灯，设置只保存在当前浏览器。</p>
      <div class="lamp-actions">
        <button type="button" data-default>恢复默认</button>
        <button type="submit" class="btn primary">这样读</button>
      </div>
    </form>
  </div>`
  const get = selector => dialog.querySelector(selector)
  const form = get('form')
  const { paper, fontSize, face } = form.elements
  const sample = get('.lamp-sample')
  const tip = get('.lamp-tip')
  const saved = document.querySelector('.reader').dataset.reading || normal
  function update() {
    sample.dataset.reading = [paper.value, fontSize.value, face.value].join(' ')
  }
  function fill(value) {
    const [tint, size, family] = value.split(' ')
    paper.value = tint
    fontSize.value = size
    face.value = family
    update()
  }
  get('.prose').textContent = document.querySelector('#chapters').dataset.sample.replace(/([？，])/g, '$1\n')
  fill(saved)
  try { localStorage.getItem('seal.reading') } catch {
    tip.textContent = '浏览器不允许保存设置，书灯只在这一页生效。'
  }
  form.addEventListener('change', update)
  get('[data-default]').addEventListener('click', () => fill(normal))
  get('.change-paper').addEventListener('click', () => {
    const names = Object.keys(papers)
    paper.value = names[(names.indexOf(paper.value) + 1) % names.length]
    update()
  })
  form.addEventListener('submit', e => {
    e.preventDefault()
    const choice = sample.dataset.reading
    try {
      if (choice === normal) localStorage.removeItem('seal.reading')
      else localStorage.setItem('seal.reading', choice)
    } catch { /* Apply locally even in a private window. */ }
    dialog.close()
    if (choice !== saved) setReading(choice)
  })
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close()
  })
  dialog.addEventListener('close', () => dialog.remove(), { once: true })
  source?.close()
  document.body.append(dialog)
  dialog.showModal()
}
