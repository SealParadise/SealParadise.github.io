// 每个位置都列出所有可能的信箱号。同一张照片里不能出现两次同一个编号。
export const boxes = ['01', '03', '07', '08', '09', '12']
export const count = ids => ids.length
export const names = ids => [...ids].sort().join(' ')

export function decide(lists, ask) {
  const answers = lists.map(ask)
  const n = new Set(answers).size
  if (n === 0) return '证据冲突'
  if (n > 1) return '继续核对'
  return answers[0]
}

function possibilities(photo) {
  let groups = [[]]
  for (const candidates of photo) {
    groups = groups.flatMap(group => candidates
      .filter(id => !group.includes(id))
      .map(id => [...group, id]))
  }
  // 寄信时，站位不同的同一组合只算一次。
  return [...new Set(groups.map(names))].map(group => group.split(' '))
}

export function merge(east, west) {
  const left = possibilities(east)
  const right = possibilities(west)
  const lists = new Set()
  for (const a of left) {
    for (const b of right) lists.add(names(new Set([...a, ...b])))
  }
  return [...lists].sort().map(line => line.split(' ')).sort((a, b) => a.length - b.length)
}

export function reports(step, scenario = '') {
  const unseen = [boxes, boxes, boxes]
  let last = boxes
  if (step >= 2) last = scenario === 'repeat' ? ['01', '03'] : ['08', '09']
  // 一份空录音不会增加约束。听到了编号，则保留两份材料都支持的候选。
  if (step === 3 && scenario !== 'wind') {
    const heard = scenario === 'conflict' ? '03' : '09'
    last = last.filter(id => id === heard)
  }
  const east = step === 0 ? unseen : [['01'], ['03'], ['07']]
  const west = step === 0 ? unseen : [['07'], ['12'], last]
  return { east, west, lists: merge(east, west) }
}
