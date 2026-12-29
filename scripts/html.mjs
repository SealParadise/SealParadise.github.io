// Small DOM helpers for use at build time and when checking the generated site.
import { parseFragment } from 'parse5'

export function* elements(node) {
  for (const child of node.childNodes ?? []) {
    if (child.tagName) yield child
    yield* elements(child.content || child)
  }
}

export function attribute(node, name, value) {
  const attr = node.attrs.find(item => item.name === name)
  if (value === undefined) return attr?.value
  if (attr) attr.value = String(value)
  else node.attrs.push({ name, value: String(value) })
}

export function textOf(node) {
  if (node.nodeName === '#text') return node.value
  return node.childNodes?.map(textOf).join('') ?? ''
}

// Store offsets into the same searchable prose, rather than a second copy
// of every paragraph. Heading IDs stay identical to the rendered anchors.
export function indexProse(root) {
  const blocks = [{ content: '' }]
  function visit(node) {
    if (node.tagName === 'pre') return
    if (node.nodeName === '#text') {
      blocks.at(-1).content += node.value
      return
    }
    if (/^h[1-6]$/.test(node.tagName)) {
      const title = textOf(node).replace(/\s+/g, ' ').trim()
      if (title) blocks.push({ id: attribute(node, 'id'), title, content: '' })
    }
    for (const child of node.childNodes ?? []) visit(child)
    if (/^(p|li|h[1-6]|br|td|th)$/.test(node.tagName)) blocks.at(-1).content += ' '
  }
  visit(root)
  let text = ''
  const outline = []
  for (const block of blocks) {
    const part = block.content.replace(/\s+/g, ' ').trim()
    if (!part) continue
    if (text) text += ' '
    if (block.id) outline.push({ at: text.length, id: block.id, title: block.title })
    text += part
  }
  return { text, outline }
}

export function wrapTable(table) {
  const parent = table.parentNode
  const wrap = parseFragment('<div class="table-wrap" tabindex="0" role="region" aria-label="数据表格"></div>').childNodes[0]
  parent.childNodes[parent.childNodes.indexOf(table)] = wrap
  wrap.parentNode = parent
  wrap.childNodes = [table]
  table.parentNode = wrap
}
