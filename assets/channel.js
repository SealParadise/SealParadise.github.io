// A chart is a square read row by row. S leaves to the right. L has a
// landing on the left. Everything except the six channels is fixed.
const bends = '└┌┐┘'
const lines = '│─'
export const ends = {
  S: [1], L: [3], '│': [0, 2], '─': [1, 3],
  '└': [0, 1], '┌': [1, 2], '┐': [2, 3], '┘': [3, 0]
}

export function rotate(tile) {
  const ring = bends.includes(tile) ? bends : lines
  const i = ring.indexOf(tile)
  return i < 0 ? tile : ring[(i + 1) % ring.length]
}

function neighbour(cell, direction, size) {
  if (direction === 1 && cell % size === size - 1 || direction === 3 && cell % size === 0) return -1
  return cell + [-size, 1, size, -1][direction]
}

// Only a pair of facing ends can light up. Never step across a row boundary.
export function trace(board) {
  const size = Math.sqrt(board.length)
  const path = [board.indexOf('S')]
  let direction = 1
  for (;;) {
    const next = neighbour(path.at(-1), direction, size)
    const entry = (direction + 2) % 4
    const sides = ends[board[next]]
    if (!sides?.includes(entry) || path.includes(next)) return path
    path.push(next)
    if (board[next] === 'L') return path
    direction = sides.find(side => side !== entry)
  }
}

// Walking from the ship also gives a small hint solver. At a bend the
// incoming side leaves only two choices. A straight has just one.
export function* routes(board, letters) {
  const size = Math.sqrt(board.length)
  const path = new Map()
  function* visit(cell, direction) {
    const next = neighbour(cell, direction, size)
    const entry = (direction + 2) % 4
    const tile = board[next]
    if (tile === 'L' && direction === 1 && letters.every(i => path.has(i))) yield new Map(path)
    if (path.has(next) || ends[tile]?.length !== 2) return
    for (const piece of bends.includes(tile) ? bends : lines) {
      if (!ends[piece].includes(entry)) continue
      path.set(next, piece)
      yield* visit(next, ends[piece].find(side => side !== entry))
      path.delete(next)
    }
  }
  yield* visit(board.indexOf('S'), 1)
}

// If several mail routes work, keep as much of the player's work as possible.
export function hint(board, letters) {
  let best
  for (const route of routes(board, letters)) {
    const changes = [...route].filter(([i, piece]) => board[i] !== piece)
    if (!best || changes.length < best.length) best = changes
  }
  return best?.[0]
}
