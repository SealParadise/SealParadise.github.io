import { encodeCard } from '../../../../assets/postcard-data.js'
import { boxes, count, decide, names, reports } from './rosters.js'

// Move the original pictures, keeping the article's alternative text and zoom controls.
const article = document.querySelector('#articleContent')
const morning = article.querySelector('img[src="east.webp"]')
const evening = article.querySelector('img[src="west.webp"]')
const photos = morning.parentElement
const desk = document.createElement('section')
desk.className = 'mail-desk'
desk.id = 'mail-desk'
desk.setAttribute('aria-label', '海豹邮局值班台，本地模拟')
desk.innerHTML = `
  <div class="desk-title">
    <strong><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#mail"/></svg>海豹邮局值班台</strong>
    <span>本地模拟</span>
  </div>
  <div class="desk-photos">
    <figure><figcaption>东岸 · 清晨</figcaption><div class="desk-ids"></div></figure>
    <figure><figcaption>西岸 · 黄昏</figcaption><div class="desk-ids"></div></figure>
  </div>
  <div class="desk-goal" role="group" aria-label="选择值班任务">
    <button type="button" data-count>只算张数</button>
    <button type="button" data-names>写收件人</button>
  </div>
  <div class="desk-report" role="status" aria-atomic="true">
    <div><strong></strong><span></span></div>
    <p></p>
  </div>
  <div class="desk-actions">
    <button type="button" data-prev>上一步</button>
    <button type="button" data-next></button>
    <a target="_blank" rel="noopener noreferrer" hidden>拆开 07 号的回信 ↗</a>
  </div>
  <div class="desk-more">
    <details>
      <summary></summary>
      <dl>
        <dt>协调员</dt><dd data-request></dd>
        <dt>助手</dt><dd data-response></dd>
        <dt>核对程序</dt><dd data-result></dd>
      </dl>
      <div class="desk-lists" role="region" aria-label="与当前证据相符的名单" tabindex="0"></div>
      <small>这是本地模拟。消息预先写好，名单由浏览器枚举，不调用模型。</small>
    </details>
    <div class="desk-scenarios">
      <button type="button" data-try="repeat">假如是 01 或 03 呢？</button>
      <button type="button" data-try="wind">假如只录到海风？</button>
      <button type="button" data-try="conflict">假如喊的是 03？</button>
    </div>
  </div>`

const find = selector => desk.querySelector(selector)
const figures = desk.querySelectorAll('figure')
const next = find('[data-next]')
const back = find('[data-prev]')
const experiments = desk.querySelectorAll('[data-try]')
const letter = find('.desk-actions a')
const goalCount = find('[data-count]')
const goalNames = find('[data-names]')
const note = article.querySelector('blockquote:last-of-type')
const card = {
  scene: 'cape', stamp: 'fest-seal', to: '今天值班的你', from: '07 号小海豹',
  date: document.querySelector('.byline time').dateTime,
  note: note.textContent.trim(),
  post: new URL(document.querySelector('link[rel="canonical"]').href).pathname
}
letter.href = '/postcards/' + encodeCard(card)
const reply = letter.cloneNode(true)
reply.hidden = false
reply.className = 'desk-reply'
reply.innerHTML = `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#mail"/></svg>
  <span>拆开 07 号的回信</span><svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#arrow"/></svg>`

let question = count
let step = 0
let scenario = ''
const announcements = [
  '两边都只报了数量。可能是同三只，也可能一只都没重复。',
  '07 号出现了两次。西岸最后一格洇湿了，可能是老朋友，也可能是新面孔。',
  '分组单把范围缩到了 08 和 09。两位都没在东岸出现，张数相同，收件人不同。',
  '点名录音里喊的是 09 号。两张合影，六次出镜，五位收件人。'
]
const requests = [
  '请各数一数，你的照片里有几只海豹？',
  '请按从左到右的顺序抄回各自的信箱号，看不清就留空。',
  '西岸，请查分组单。第三格可能是谁？',
  '西岸，请查当时的点名记录，确认第三格的编号。'
]
const responses = [
  '东岸 3 只，西岸 3 只。',
  '东岸背面写着 01、03、07。西岸背面是 07、12，第三格看不清。',
  '西岸分组单第 3 行写的是蓝组，成员只有 08 和 09。',
  '西岸录音文字稿第 6 行记着「最右边的 09 号，往中间靠一点！」'
]
const changes = {
  repeat: {
    report: '01 和 03 都在东岸出现过。最后一格没认清，名单却已经确定。',
    response: '假设第三位来自另一个小组，成员是 01 和 03。'
  },
  wind: {
    report: '录音里只有海风。五张纸可以备好，最后一张留给值班员核对，别猜是 08 还是 09。',
    response: '录音听不清。已用完两次补查机会，没有新的编号。'
  },
  conflict: {
    report: '分组单说是 08 或 09，录音却说是 03。两份材料无法同时成立，先请摄影师核对。',
    response: '假设录音中喊的是 03 号，和蓝组的成员名单对不上。'
  }
}

function label(figure, slots) {
  const row = figure.querySelector('.desk-ids')
  if (step === 0) {
    row.textContent = slots.length + ' 只'
    return
  }
  row.replaceChildren(...slots.map(ids => {
    const tag = document.createElement('span')
    tag.textContent = ids === boxes ? '？' : ids.join('/') || '冲突'
    if (ids.length !== 1) tag.className = 'uncertain'
    else if (ids[0] === '07') tag.className = 'twice'
    return tag
  }))
}

function render() {
  const { east, west, lists } = reports(step, scenario)
  label(figures[0], east)
  label(figures[1], west)
  const answer = decide(lists, question)
  const pending = answer === '继续核对'
  const conflict = !lists.length
  const ready = !pending && !conflict
  const min = lists[0]?.length
  const max = lists.at(-1)?.length
  const total = conflict ? '证据冲突' : (min === max ? min : min + '～' + max) + ' 张'
  goalCount.setAttribute('aria-pressed', question === count)
  goalNames.setAttribute('aria-pressed', question === names)
  find('.desk-report strong').textContent = total
  const status = ready ? (question === count ? '可以开印' : '名单已齐') :
    step === 3 ? '转人工核对' : answer
  find('.desk-report span').textContent = status
  desk.dataset.ready = String(ready)
  const detail = changes[scenario]?.report ?? announcements[step]
  find('.desk-report p').textContent = lists.length === 1 ? detail + ' 收件人是 ' + names(lists[0]) + '。' : detail
  find('summary').textContent = '查看交接记录 · ' + (conflict ? '没有相符的名单' : lists.length + ' 种名单')
  find('[data-request]').textContent = requests[step]
  find('[data-response]').textContent = changes[scenario]?.response ?? responses[step]
  const test = question === count ? '每份名单的人数' : '每份名单的收件人'
  find('[data-result]').textContent = conflict ? '没有同时符合两份材料的名单。' :
    '比较' + test + '，' + (pending ? '答案还不唯一。' : '答案已经唯一。')
  find('.desk-lists').hidden = conflict
  find('.desk-lists').replaceChildren(...lists.map(ids => {
    const row = document.createElement('div')
    row.textContent = names(ids)
    return row
  }))
  find('.desk-lists').scrollTop = 0
  back.disabled = step === 0
  for (const button of experiments) {
    button.hidden = Boolean(scenario) || step !== (button.dataset.try === 'repeat' ? 2 : 3)
  }
  if (scenario) next.textContent = step === 2 ? '换回原分组单' : '恢复点名记录'
  else if (step === 2 && ready) next.textContent = '接着写收件人'
  else if (step < 3) next.textContent = ['请两岸报编号', '查西岸分组单', '查点名记录'][step]
  next.hidden = step === 3 && !scenario
  letter.hidden = !next.hidden
}

goalCount.onclick = () => { question = count; render() }
goalNames.onclick = () => { question = names; render() }
next.onclick = () => {
  if (scenario) scenario = ''
  else if (step === 2 && question === count) question = names
  else step++
  render()
  if (!letter.hidden) letter.focus({ preventScroll: true })
}
back.onclick = () => {
  scenario = ''
  step--
  render()
  if (back.disabled) next.focus({ preventScroll: true })
}
for (const button of experiments) {
  button.onclick = () => {
    scenario = button.dataset.try
    render()
    next.focus({ preventScroll: true })
  }
}
render()
figures[0].firstElementChild.after(morning)
figures[1].firstElementChild.after(evening)
photos.replaceWith(desk)
note.className = 'desk-note'
note.append(reply)
