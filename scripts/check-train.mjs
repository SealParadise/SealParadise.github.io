import assert from 'node:assert/strict'
import { serialize } from 'parse5'
import { attribute as attr, elements, textOf } from './html.mjs'
import { stations } from './train.mjs'
import { encode, decode } from '../assets/train-sketch.js'

function checkSketch() {
  // A fixed example keeps the point grid and the pen-lift byte compatible
  // with drawings already sent, even if both encoder and decoder change.
  const sample = [[[0, 0], [250, 150]], [[12, 51]]]
  assert.equal(encode(sample), 'v1-AAD6lv8MMw')
  assert.deepEqual(decode(encode(sample)), sample)
  const large = Array.from({ length: 40 }, (_, i) => Array.from({ length: 15 }, (_, j) => [i * 6, j * 10]))
  const code = encode(large)
  assert(code.length < 1700)
  assert.deepEqual(decode(code), large)
  assert.throws(() => encode([...large, [[0, 0]]]))
  const raw = bytes => 'v1-' + Buffer.from(bytes).toString('base64url')
  for (const invalid of [
    '', 'v1-', 'v2-AAE', 'v1-%%%=', code + 'a', raw([0]), raw([251, 0]), raw([0, 151]),
    raw([255, 0, 1]), raw([0, 1, 255]), raw([0, 1, 255, 255, 1, 2]), raw(new Uint8Array(1202)),
    raw([...Array(40).fill([0, 0, 255]).flat(), 1, 2])
  ]) assert.equal(decode(invalid), undefined, '只接受能完整重放的画笺')
}

export function checkTrain(nodes, posts) {
  const names = stations.map(s => s.id)
  assert.equal(new Set(names).size, 7)
  assert.equal(names.at(-1), 'night')
  const byClass = name => nodes.filter(n => attr(n, 'class') === name)
  const notes = byClass('station-note')
  assert.deepEqual(notes.map(n => attr(n, 'data-station')), names)
  assert.deepEqual(nodes.map(n => attr(n, 'data-stop')).filter(Boolean), names.slice(0, -1))

  const [plates] = byClass('rail-plates')
  const ids = new Set([...elements(plates)].map(n => attr(n, 'id')).filter(Boolean))
  const svg = serialize(plates)
  assert.doesNotMatch(svg, /NaN|undefined|<script|<image|(?:href="|url\()[^#]/)
  for (const [, ref] of svg.matchAll(/(?:href="|url\()#([^")]+)/g)) assert(ids.has(ref), ref)
  let previous = ''
  for (const [i, note] of notes.entries()) {
    const { id, name, alt, story, post, title, clue } = stations[i]
    assert.match(id, /^[a-z]+$/)
    assert(ids.has('rail-view-' + id))
    assert(name && title && alt && clue && story.split('\n').length === 2, name)
    assert.equal(attr(note, 'data-alt'), alt)
    const original = posts.find(p => p.url === post)
    const month = original.day.slice(0, 7)
    if (id !== 'night') assert(month > previous, '慢车按月份排列，每月停一站')
    previous = month
    const parts = [...elements(note)]
    const links = parts.filter(n => n.tagName === 'a')
    assert.deepEqual(links.map(n => attr(n, 'href')), [`/archives/${original.year}/${original.month}/`, post])
    assert(textOf(links[1]).includes(original.title))
    assert.equal(attr(parts.find(n => n.tagName === 'time'), 'datetime'), original.day)
    assert(textOf(note).includes(story))
    assert(parts.some(n => n.tagName === 'use' && attr(n, 'href') === '#rail-view-' + id))
  }
  checkSketch()
}
