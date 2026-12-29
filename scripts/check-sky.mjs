import assert from 'node:assert/strict'
import { parseFragment } from 'parse5'
import { attribute as attr, elements } from './html.mjs'
import { stars, starPath } from './constellations.mjs'
import { read } from './content.mjs'
import { limits } from '../assets/postcard-data.js'

export function checkSky(posts) {
  const charts = [...elements(parseFragment(read('observatory/index.html')))].map(n => attr(n, 'data-chart')).filter(Boolean)
  const choice = [...elements(parseFragment(read('postcards/index.html')))].filter(n => attr(n, 'data-sky'))
  const ids = stars.map(s => s.id)
  assert.equal(new Set(ids).size, 8, '星图的八个位置各要一幅不同的画')
  assert.deepEqual(charts, ids)
  assert.deepEqual(choice.map(n => attr(n, 'data-sky')), ids)
  for (const [i, star] of stars.entries()) {
    const { id, name, clue, hint, note, post, points, routes } = star
    assert.match(id, /^[a-z0-9-]+$/)
    assert(name && clue && hint && note.length <= limits.note && note.split('\n').length === 2, id)
    if (post) assert(posts.some(p => p.url === post), '请更新星图附文 ' + id)
    assert.equal(attr(choice[i], 'data-post'), post || '')
    assert.equal(attr(choice[i], 'data-note'), note)
    const stamp = [...elements(choice[i])].find(n => n.tagName === 'img')
    assert.equal(attr(stamp, 'src'), starPath(id))
    assert.equal(attr(stamp, 'loading'), 'lazy')
    // Leave a tappable target around every point on the smallest telescope.
    assert.deepEqual([...new Set(routes.join(''))].sort(), points.map((_, j) => String(j)), id)
    for (const [j, [x, y]] of points.entries()) {
      assert(Math.hypot(x-200, y-200) <= 166, id + ' 的星星太靠近表盘边缘')
      for (const [a, b] of points.slice(0,j)) {
        assert(Math.hypot(x-a, y-b) >= 57, id + ' 有两颗星挨得太近')
      }
    }
  }
}
