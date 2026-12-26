// Small DOM helpers for use at build time and when checking the generated site.
import { parseFragment } from 'parse5'

export function* elements(node) {
  for (const child of node.childNodes ?? []) {
    if (child.tagName) yield child
    yield* elements(child)
  }
}

export function attribute(node, name, value) {
  const attr = node.attrs.find(item => item.name === name)
  if (value === undefined) return attr?.value
  if (attr) attr.value = String(value)
  else node.attrs.push({ name, value: String(value) })
}

export function textOf(node, prose = false) {
  if (node.nodeName === '#text') return node.value
  if (prose && node.tagName === 'pre') return ''
  const text = node.childNodes?.map(n => textOf(n, prose)).join('') ?? ''
  return prose && /^(p|li|h[1-6]|br|td|th)$/.test(node.tagName) ? text + ' ' : text
}

export function wrapTable(table) {
  const parent = table.parentNode
  const wrap = parseFragment('<div class="table-wrap" tabindex="0" role="region" aria-label="数据表格"></div>').childNodes[0]
  parent.childNodes[parent.childNodes.indexOf(table)] = wrap
  wrap.parentNode = parent
  wrap.childNodes = [table]
  table.parentNode = wrap
}
