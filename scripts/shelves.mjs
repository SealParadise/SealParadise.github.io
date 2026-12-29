import { parse } from 'yaml'
import { read } from './content.mjs'

const topics = parse(read('content/lessons.yml'))
// Use the course tag rather than a document type as a shelf. Future essays
// without a course fall back to their category, or an explicit series.
const formats = new Set(['实验报告', '作业', '课程作业', '期末复习', '游戏策划书', '游戏评测',
  '用户指南', '开发手册', '设计报告', '进度周报', '测试报告'])

export function course(post) {
  return post.series || post.tags.find(tag => tag !== post.category && !formats.has(tag)) || post.category
}

export function shelves(posts) {
  const groups = new Map()
  for (const p of posts) {
    const label = course(p)
    if (!groups.has(label)) groups.set(label, [])
    // The site posts newest first. Start on the first experiment in each course.
    groups.get(label).unshift(p)
  }
  // A review makes sense at the end even if it was published earlier.
  for (const list of groups.values()) {
    list.sort((a, b) => Number(a.tags.includes('期末复习')) - Number(b.tags.includes('期末复习')))
  }
  return groups
}

export function lesson(post) {
  const group = course(post)
  const number = post.title.startsWith(group) ? post.title.slice(group.length).replace(/^[\s-]+/, '') : post.title
  const topic = post.lesson || topics[group]?.[number]
  return { number: topic ? number : '', title: topic || number || post.title }
}

export function lengthLabel(post) {
  return post.pdf ? 'PDF' + (post.pages ? ' · ' + post.pages + ' 页' : '') : '正文'
}
