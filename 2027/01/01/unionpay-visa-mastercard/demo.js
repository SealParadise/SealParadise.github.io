// The worked example stays in the Markdown for print and script-free readers.
const example = document.querySelector('#把两张小票放在一起 ~ ul')
if (example) {
  const slip = document.createElement('section')
  slip.className = 'card-slip'
  slip.setAttribute('aria-label', '一万日元的换汇试算')
  slip.innerHTML = `
    <div class="slip-controls">
      <div><strong>换个汇率算一算</strong><button type="button">还原</button></div>
      <label for="yen-rate">每 100 日元折合 <b data-rate></b></label>
      <input type="range" id="yen-rate" min="4.50" max="5.70" step="0.01" value="5">
      <label for="card-fee">货币转换费率 <b data-fee></b></label>
      <input type="range" id="card-fee" min="0" max="3" step="0.1" value="1.5">
      <small>模拟汇率，商户报价固定为 540 元。</small>
    </div>
    <div class="slip-paper">
      <strong>水族馆纪念品店</strong>
      <dl>
        <div><dt>海豹玩偶 × 1</dt><dd>10,000 日元</dd></div>
        <div><dt>折合人民币</dt><dd data-base></dd></div>
        <div><dt>转换费</dt><dd data-charge></dd></div>
        <div><dt>日元付款合计</dt><dd data-total></dd></div>
      </dl>
      <div role="status" aria-atomic="true"></div>
    </div>`

  const get = selector => slip.querySelector(selector)
  const rate = get('#yen-rate')
  const fee = get('#card-fee')
  const yuan = fen => (fen / 100).toFixed(2) + ' 元'
  const quote = 54000 // CNY, in fen

  function update() {
    // 10,000 JPY = 100 lots of 100 JPY. Round the fee to the nearest fen.
    const base = Math.round(rate.valueAsNumber * 100) * 100
    const charge = Math.round(base * Math.round(fee.valueAsNumber * 100) / 10000)
    const difference = quote - base - charge
    get('[data-rate]').textContent = rate.valueAsNumber.toFixed(2) + ' 元'
    get('[data-fee]').textContent = fee.valueAsNumber.toFixed(1) + '%'
    get('[data-base]').textContent = yuan(base)
    get('[data-charge]').textContent = yuan(charge)
    get('[data-total]').textContent = yuan(base + charge)
    get('[role=status]').textContent = difference === 0 ? '两种付法一样贵'
      : (difference > 0 ? '选日元' : '选人民币') + '少花 ' + yuan(Math.abs(difference))
  }

  slip.addEventListener('input', update)
  get('button').addEventListener('click', () => {
    for (const input of [rate, fee]) input.value = input.defaultValue
    update()
  })
  update()
  example.after(slip)
}
