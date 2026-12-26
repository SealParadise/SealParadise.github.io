import { mkdirSync, writeFileSync } from 'node:fs'
import { stringify } from 'yaml'

const [slug, ...words] = process.argv.slice(2)
if (!slug || !/^[\p{L}\p{N}_-]+$/u.test(slug) || !words.length) {
  console.error('用法：npm run new -- my-post "文章标题"')
  process.exit(1)
}

const now = new Date()
const date = new Date(now.getTime() + 8 * 3600_000).toISOString().slice(0, 19) + '+08:00'
mkdirSync('content/drafts', { recursive: true })
const name = `content/drafts/${date.slice(0,10)}-${slug}.md`
const front = stringify({
  title: words.join(' '), date, category: '随笔', tags: [], cover: 'lighthouse', summary: ''
})
writeFileSync(name, `---\n${front}---\n\n`, {flag: 'wx'})
console.log(`已创建 ${name}，写好后移入 content/posts/，再运行 npm run build。`)
