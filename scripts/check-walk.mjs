import assert from 'node:assert/strict'
import { attribute as attr, elements, textOf } from './html.mjs'
import { read } from './content.mjs'
import { places, routes, tickets } from './walk.mjs'
import { readTicket, stationLink } from '../assets/itinerary.js'

export function checkWalk(nodes) {
  const ids = places.map(p => p.id)
  assert.equal(new Set(ids).size, ids.length)
  const signs = nodes.filter(n => attr(n, 'data-stop'))
  assert.deepEqual(signs.map(n => attr(n, 'data-stop')), ids)
  const chooser = nodes.find(n => attr(n, 'data-routes'))
  assert.deepEqual(JSON.parse(attr(chooser, 'data-routes')), routes)
  const list = nodes.find(n => attr(n, 'class') === 'directions')
  const steps = [...elements(list)].filter(n => n.tagName === 'a')
  assert.deepEqual(steps.map(link => attr(link, 'href')), routes[0].slice(1).map(id => places.find(p => p.id === id).href))

  // Every point must remain readable on a small map. In particular, a
  // neighbouring transparent link should not intercept another sign.
  for (const [i, { id, name, href, x, y, hint }] of places.entries()) {
    assert.match(id, /^[a-z][a-z0-9-]*$/)
    assert.equal(attr(signs[i], 'href'), href)
    assert.equal(attr(signs[i], 'data-hint'), hint)
    assert.equal(attr(signs[i], 'transform'), `translate(${x} ${y})`)
    assert(textOf(signs[i]).includes(name))
    assert(x >= 95 && x <= 705 && y >= 87 && y <= 636, name)
    for (const neighbour of places.slice(0, i)) {
      assert(Math.abs(x - neighbour.x) >= 190 || Math.abs(y - neighbour.y) >= 187, name + ' 与 ' + neighbour.name + ' 太近')
    }
  }
  const codes = new Set()
  for (const id of ids) {
    const batch = JSON.parse(read('assets/routes/' + id + '.json'))
    for (const [via, qr] of Object.entries(batch)) {
      assert(via.startsWith(id + '.') && !codes.has(via))
      codes.add(via)
      const bits = Buffer.from(qr, 'base64')
      assert(bits[0] && bits.length === 1 + Math.ceil(bits[0] ** 2 / 8), via)
    }
  }
  assert.equal(codes.size, ids.length * (ids.length - 1) * (ids.length - 2))
  const origin = 'https://example.org'
  for (const stops of tickets()) {
    assert(codes.has(stops.join('.')))
    for (const [n, id] of stops.entries()) {
      const url = new URL(stationLink(stops, n), origin)
      assert.deepEqual(readTicket(url), { ids: stops, n })
      url.searchParams.delete('walk')
      const target = new URL(places.find(place => place.id === id).href, origin)
      assert.deepEqual([url.pathname, [...url.searchParams], url.hash], [target.pathname, [...target.searchParams], target.hash])
    }
  }
  for (const invalid of ['books.books.sky.1', 'books.pond.who.1', 'books.sky.pond.4', 'books.sky.pond.2']) {
    assert(!readTicket(new URL('/library/?walk=' + invalid, origin)))
  }
  for (const [title, ...stops] of routes) assert(title && codes.has(stops.join('.')), title + ' 路线有误')
}
