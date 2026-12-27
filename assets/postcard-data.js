// Only the link contains the message. A versioned URL fragment travels with
// the reader, without being part of a request to the static site.
export const limits = { name: 12, note: 80, lines: 5 }

export function localDate(now = new Date()) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}

export function encodeCard(card) {
  const bytes = new TextEncoder().encode(JSON.stringify(card))
  return '#v1.' + btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

export function decodeCard(hash) {
  if (hash.length > 2400 || !/^#v1\.[a-zA-Z0-9_-]+$/.test(hash)) return null
  try {
    const raw = atob(hash.slice(4).replaceAll('-', '+').replaceAll('_', '/'))
    const bytes = Uint8Array.from(raw, ch => ch.charCodeAt(0))
    const { scene, stamp, to, from, note, date, post } = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
    if (![scene, stamp, to, from, note, date, post].every(v => typeof v === 'string')) return null
    if (![to, from].every(v => v.trim() && v.length <= limits.name && !/[\r\n]/.test(v))) return null
    if (!note.trim() || note.length > limits.note || note.includes('\r') || note.split('\n').length > limits.lines) return null
    if (!/^\d{4}-\d\d-\d\d$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date) return null
    // The caller resolves all three references through the page's own catalog.
    return { scene, stamp, to, from, note, date, post }
  } catch {
    return null
  }
}
