import assert from 'node:assert/strict'
import { serialize } from 'parse5'
import { attribute as attr, elements, textOf } from './html.mjs'
import { voyages } from './voyage.mjs'
import { stage, outset, travel } from './theatre-art.mjs'
import { hint, rotate, routes, trace } from '../assets/channel.js'

// Follow the lit channel independently of the suggested rotations. A route
// to the lighthouse is only a solution if all the mail is on board.
function checkChart({ name, board, letters }) {
  const solutions = [...routes(board, letters)]
  assert(solutions.length && hint(board, letters), name + ' 应能解开，也不能一开始就通航')
  for (const route of solutions) {
    const tiles = [...board].map((tile, i) => route.get(i) ?? tile)
    const path = trace(tiles)
    assert.deepEqual(path, [board.indexOf('S'), ...route.keys(), board.indexOf('L')], name)
    assert(letters.every(i => path.includes(i)), name)
    assert.equal(hint(tiles, letters), undefined)
  }

  // A detour that leaves a letter behind needs another hint.
  for (const route of routes(board, [])) {
    const tiles = [...board].map((tile, i) => route.get(i) ?? tile)
    assert.equal(Boolean(hint(tiles, letters)), letters.some(i => !route.has(i)), name)
  }

  // Even after turning every tile, hints must make progress and must never
  // replace a bend by a straight (or the other way around).
  for (const tiles of [[...board], [...board].map(rotate)]) {
    for (let turn = 0; turn < board.length; turn++) {
      const help = hint(tiles, letters)
      if (!help) break
      const [i, target] = help
      const a = rotate(tiles[i]), b = rotate(a)
      assert(tiles[i] !== target && [a, b, rotate(b)].includes(target), name)
      tiles[i] = target
    }
    const path = trace(tiles)
    assert.equal(tiles[path.at(-1)], 'L', name)
    assert(letters.every(i => path.includes(i)), name)
  }
}

export function checkVoyage(nodes) {
  const ports = nodes.filter(n => attr(n, 'data-port'))
  const ids = voyages.map(v => v.id)
  assert.equal(new Set(ids).size, 8)
  assert.equal(new Set(voyages.map(v => v.post)).size, ports.length)
  assert.deepEqual(ports.map(n => attr(n, 'data-port')), ids)
  const stamps = nodes.map(n => attr(n, 'data-stamp')).filter(Boolean)
  assert.equal(stamps.join(''), '这一回换我来接你')
  for (const [i, v] of voyages.entries()) {
    assert.equal(attr(ports[i], 'data-chart'), v.board)
    assert.equal(attr(ports[i], 'data-mail'), v.letters.join(' '))
    assert.equal(v.note[0], stamps[i])
    assert(v.name && v.from && v.line && v.note.split('\n').length === 2, v.id)
    const slip = [...elements(ports[i])].find(n => attr(n, 'class') === 'mail-slip')
    assert(textOf(slip).includes(v.note))
    assert([...elements(slip)].some(n => n.tagName === 'a' && attr(n, 'href') === v.post))
    checkChart(v)
  }
  assert.deepEqual(trace('..SL.....'), [2], '不能跨行')
  assert.deepEqual(trace('S┐L.└┘...'), [0, 1, 4, 5], '只能从左边靠岸')
  assert.equal([...'│─└┌┐┘'].map(rotate).join(''), '─│┌┐┘└')
  assert(nodes.some(n => attr(n, 'href') === '/voyage/theatre/'))
}

export function checkTheatre(nodes) {
  const { card, height, length, band, left, right, top, slack, grip } = stage
  assert(left > 0 && right > left && right < card)
  assert(slack > 0 && top > slack && top + band + slack < height)
  assert.equal(outset + length - card, grip, '启航时蓝色的一端须露在卡片外')
  assert.equal(outset + travel, -grip, '靠岸时红色的一端须露在卡片外')
  const stageNode = nodes.find(n => attr(n, 'class') === 'puppet-show')
  assert.equal(Number(attr(stageNode, 'data-travel')), travel)
  assert.equal(Number(attr(stageNode, 'data-start')), outset)
  // The saved image can only refer to drawings copied onto the sheet.
  const defs = nodes.find(n => attr(n, 'class') === 'puppets')
  const sheet = nodes.find(n => attr(n, 'class') === 'cut-sheet')
  const ids = new Set([...elements(defs)].map(n => attr(n, 'id')))
  const svg = serialize(defs) + serialize(sheet)
  assert.doesNotMatch(svg, /NaN|undefined|<script|<image/)
  for (const [, id] of svg.matchAll(/(?:href="|url\()#([^")]+)/g)) assert(ids.has(id), id)
  for (const part of ['card', 'tab']) {
    assert([...elements(sheet)].some(n => attr(n, 'href') === '#sea-' + part))
  }
}
